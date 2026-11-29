$ErrorActionPreference = "Stop"
$root = [IO.Path]::GetFullPath($PSScriptRoot)
$port = 8765

$mime = @{
    ".html" = "text/html; charset=utf-8"
    ".js"   = "application/javascript"
    ".mjs"  = "application/javascript"
    ".css"  = "text/css"
    ".json" = "application/json"
    ".wasm" = "application/wasm"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".svg"  = "image/svg+xml"
    ".gif"  = "image/gif"
    ".ico"  = "image/x-icon"
    ".woff" = "font/woff"
    ".woff2" = "font/woff2"
    ".ttf" = "font/ttf"
    ".txt"  = "text/plain; charset=utf-8"
    ".zip"  = "application/zip"
}

if (!(Test-Path (Join-Path $root "index.html"))) {
    throw "ERROR: index.html not found."
}

$server = [Net.Sockets.TcpListener]::new(
    [Net.IPAddress]::Loopback, $port
)
$server.Start()

Write-Host "SPOTYSID LOCAL SERVER READY" -ForegroundColor Green
Write-Host "http://localhost:$port/"
Start-Process "http://localhost:$port/"

try {
    while ($true) {
        $client = $server.AcceptTcpClient()
        try {
            $client.ReceiveTimeout = 3000
            $client.SendTimeout = 15000
            $stream = $client.GetStream()
            $reader = [IO.StreamReader]::new($stream)

            $request = $reader.ReadLine()
            if (!$request) { continue }

            $parts = $request.Split(" ")
            if ($parts.Length -lt 3) { continue }

            for ($i = 0; $i -lt 100; $i++) {
                $line = $reader.ReadLine()
                if (!$line) { break }
            }

            $method = $parts[0]
            $path = ($parts[1] -split "\?", 2)[0]
            $path = [Uri]::UnescapeDataString($path)
            $path = $path.TrimStart("/")
            if (!$path) { $path = "index.html" }

            $file = [IO.Path]::GetFullPath(
                (Join-Path $root $path)
            )

            $prefix = $root.TrimEnd("\") + "\"
            $allowed = $file.StartsWith(
                $prefix,
                [StringComparison]::OrdinalIgnoreCase
            )

            $status = "404 Not Found"
            $type = "text/plain"
            $data = [Text.Encoding]::UTF8.GetBytes("Not found")

            if ($method -notin @("GET", "HEAD")) {
                $status = "405 Method Not Allowed"
            }
            elseif ($allowed -and (Test-Path -LiteralPath $file -PathType Leaf)) {
                $status = "200 OK"
                $ext = [IO.Path]::GetExtension($file).ToLower()
                $type = $mime[$ext]
                if (!$type) {
                    $type = "application/octet-stream"
                }
                $data = [IO.File]::ReadAllBytes($file)
            }

            $header = "HTTP/1.1 $status`r`n"
            $header += "Content-Type: $type`r`n"
            $header += "Content-Length: $($data.Length)`r`n"
            $header += "Cache-Control: no-cache`r`n"
            $header += "Connection: close`r`n`r`n"

            $bytes = [Text.Encoding]::ASCII.GetBytes($header)
            $stream.Write($bytes, 0, $bytes.Length)

            if ($method -ne "HEAD") {
                $stream.Write($data, 0, $data.Length)
            }
            $stream.Flush()
        }
        catch {
            Write-Host $_.Exception.Message
        }
        finally {
            $client.Close()
        }
    }
}
finally {
    $server.Stop()
}