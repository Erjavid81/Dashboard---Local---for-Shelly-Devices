$ImagesDir = "images"
if (-Not (Test-Path -Path $ImagesDir)) {
    New-Item -ItemType Directory -Path $ImagesDir | Out-Null
}

# Known URLs for some devices (these might break, but we try)
$devices = @{
    "shelly-1" = "https://www.shelly.cloud/images/products/shelly1.png";
    "shelly-2pm" = "https://www.shelly.cloud/images/products/shelly2pm.png";
    "shelly-plug-s" = "https://www.shelly.cloud/images/products/shellyplugs.png";
    "shelly-dimmer2" = "https://www.shelly.cloud/images/products/shellydimmer2.png";
    "shelly-3em" = "https://www.shelly.cloud/images/products/shelly3em.png";
    "shelly-trv" = "https://www.shelly.cloud/images/products/shellytrv.png";
    "shelly-rgbw2" = "https://www.shelly.cloud/images/products/shellyrgbw2.png"
}

foreach ($device in $devices.GetEnumerator()) {
    $name = $device.Key
    $url = $device.Value
    $outFile = Join-Path -Path $ImagesDir -ChildPath "$name.png"
    
    try {
        Invoke-WebRequest -Uri $url -OutFile $outFile -UseBasicParsing -ErrorAction Stop
        Write-Host "Downloaded $name.png"
    } catch {
        # Fallback to SVG if URL fails
        $svgFile = Join-Path -Path $ImagesDir -ChildPath "$name.svg"
        $color = "#" + (Get-Random -Minimum 1048576 -Maximum 16777215).ToString("X6")
        $svgContent = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="20" fill="#152438" stroke="#FF6B00" stroke-width="2"/>
  <text x="50" y="55" font-family="sans-serif" font-size="14" font-weight="bold" fill="#E8EFF8" text-anchor="middle">$name</text>
</svg>
"@
        Set-Content -Path $svgFile -Value $svgContent
        Write-Host "Generated fallback SVG for $name"
    }
}
Write-Host "Image generation complete."
