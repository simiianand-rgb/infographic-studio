#!/usr/bin/env swift
// seq2mp4.swift — turn a dossier_rail frame folder into ONE H.264 .mp4.
//
//   swift scripts/seq2mp4.swift <frames-dir> [out.mp4]
//
// WHY THIS EXISTS. The frame folder is editor-agnostic by design, but "import
// 23 stills and set each one's duration by hand" is agnostic the way a pile of
// lumber is agnostic. This collapses the folder to a single clip whose timing
// is already correct, so CapCut, Edits, Premiere and Resolve all take it the
// same way, and re-timing means re-running one command, not redoing an edit.
//
// It reads edl.json from the folder (written by dossier_rail.mjs) and honours
// the per-kind durations there. No ffmpeg: this is AVFoundation, which ships
// with macOS, so the pipeline has no install step.

import AVFoundation
import AppKit
import Foundation

struct Cut: Decodable { let file: String; let kind: String; let dur: Double }
struct EDL: Decodable { let fps: Int; let width: Int; let height: Int; let cuts: [Cut] }

func die(_ m: String) -> Never { FileHandle.standardError.write(("seq2mp4: " + m + "\n").data(using: .utf8)!); exit(1) }

let args = CommandLine.arguments
guard args.count >= 2 else { die("usage: swift scripts/seq2mp4.swift <frames-dir> [out.mp4]") }
let dir = URL(fileURLWithPath: args[1]).standardizedFileURL
let edlURL = dir.appendingPathComponent("edl.json")
guard let edlData = try? Data(contentsOf: edlURL) else { die("no edl.json in \(dir.path) — run dossier_rail.mjs first") }
let edl = try JSONDecoder().decode(EDL.self, from: edlData)
guard !edl.cuts.isEmpty else { die("edl.json has no cuts") }

let outURL = args.count >= 3
    ? URL(fileURLWithPath: args[2]).standardizedFileURL
    : dir.appendingPathComponent(dir.lastPathComponent + ".mp4")
if FileManager.default.fileExists(atPath: outURL.path) { try? FileManager.default.removeItem(at: outURL) }

let fps = Int32(edl.fps)
let W = edl.width, H = edl.height

let writer = try AVAssetWriter(outputURL: outURL, fileType: .mp4)
let settings: [String: Any] = [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: W,
    AVVideoHeightKey: H,
    AVVideoCompressionPropertiesKey: [
        // 12 Mbps at 1080x1920. High enough that the redaction bars keep hard
        // edges after the platform re-encodes; that crispness is the device.
        AVVideoAverageBitRateKey: 12_000_000,
        AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
        AVVideoMaxKeyFrameIntervalKey: edl.fps,
    ],
]
let input = AVAssetWriterInput(mediaType: .video, outputSettings: settings)
input.expectsMediaDataInRealTime = false
let adaptor = AVAssetWriterInputPixelBufferAdaptor(
    assetWriterInput: input,
    sourcePixelBufferAttributes: [
        kCVPixelBufferPixelFormatTypeKey as String: Int(kCVPixelFormatType_32BGRA),
        kCVPixelBufferWidthKey as String: W,
        kCVPixelBufferHeightKey as String: H,
    ])
guard writer.canAdd(input) else { die("writer rejected the video input") }
writer.add(input)
writer.startWriting()
writer.startSession(atSourceTime: .zero)

func buffer(for url: URL) -> CVPixelBuffer? {
    guard let img = NSImage(contentsOf: url),
          let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { return nil }
    var pb: CVPixelBuffer?
    guard CVPixelBufferCreate(kCFAllocatorDefault, W, H, kCVPixelFormatType_32BGRA,
            [kCVPixelBufferCGImageCompatibilityKey: true,
             kCVPixelBufferCGBitmapContextCompatibilityKey: true] as CFDictionary, &pb) == kCVReturnSuccess,
          let px = pb else { return nil }
    CVPixelBufferLockBaseAddress(px, [])
    defer { CVPixelBufferUnlockBaseAddress(px, []) }
    guard let ctx = CGContext(data: CVPixelBufferGetBaseAddress(px), width: W, height: H,
            bitsPerComponent: 8, bytesPerRow: CVPixelBufferGetBytesPerRow(px),
            space: CGColorSpaceCreateDeviceRGB(),
            bitmapInfo: CGImageAlphaInfo.noneSkipFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue)
    else { return nil }
    ctx.draw(cg, in: CGRect(x: 0, y: 0, width: W, height: H))
    return px
}

// Each still is written once per frame of its own duration. Duplicating the
// pixel buffer rather than stretching one is what keeps the cut exactly on the
// frame grid, so an editor's snapping agrees with cuts.csv.
var frameIndex: Int64 = 0
var written = 0
for cut in edl.cuts {
    let url = dir.appendingPathComponent(cut.file)
    guard let px = buffer(for: url) else { die("could not read \(cut.file)") }
    let n = max(1, Int((cut.dur * Double(fps)).rounded()))
    for _ in 0..<n {
        while !input.isReadyForMoreMediaData { usleep(2000) }
        adaptor.append(px, withPresentationTime: CMTime(value: frameIndex, timescale: fps))
        frameIndex += 1
    }
    written += 1
    FileHandle.standardError.write("  \(cut.file)  \(cut.kind)  \(n)f\n".data(using: .utf8)!)
}

input.markAsFinished()
let done = DispatchSemaphore(value: 0)
writer.finishWriting { done.signal() }
done.wait()
if writer.status != .completed { die("write failed: \(writer.error?.localizedDescription ?? "unknown")") }

let secs = Double(frameIndex) / Double(fps)
print(String(format: "%@  —  %d stills, %d frames, %.2fs @ %dfps, %dx%d",
             outURL.path, written, Int(frameIndex), secs, Int(fps), W, H))
