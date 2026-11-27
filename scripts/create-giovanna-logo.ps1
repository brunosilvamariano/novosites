Add-Type -AssemblyName System.Drawing
$target = Join-Path $PSScriptRoot '../public/brand/giovanna-bini'
[System.IO.Directory]::CreateDirectory($target) | Out-Null
function Outline($text, $family, $size, $x, $y) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $f = New-Object System.Drawing.FontFamily($family)
  $p.AddString($text,$f,0,$size,[System.Drawing.PointF]::new($x,$y),[System.Drawing.StringFormat]::GenericTypographic)
  $points=$p.PathPoints; $types=$p.PathTypes; $d=''; $i=0
  while($i -lt $points.Length) {
    $kind=$types[$i] -band 7
    $a=$points[$i].X.ToString('0.###',[cultureinfo]::InvariantCulture)+','+$points[$i].Y.ToString('0.###',[cultureinfo]::InvariantCulture)
    if($kind -eq 0){$d+='M'+$a; $i++}
    elseif($kind -eq 1){$d+='L'+$a; if($types[$i] -band 128){$d+='Z'}; $i++}
    else {
      $d+='C'+$a
      foreach($j in @(($i+1),($i+2))){$d+=' '+$points[$j].X.ToString('0.###',[cultureinfo]::InvariantCulture)+','+$points[$j].Y.ToString('0.###',[cultureinfo]::InvariantCulture)}
      if($types[$i+2] -band 128){$d+='Z'}; $i+=3
    }
  }
  $p.Dispose(); $f.Dispose(); return '<path d="'+$d+'"/>'
}
# A single unfolding flower: fine botanical lines, generous space and a quiet serif wordmark.
$flower='<g fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M48 66C30 54 29 34 47 17C64 34 65 54 48 66Z"/><path d="M45 64C26 63 15 50 17 33C35 34 46 45 48 61"/><path d="M51 64C70 63 81 50 79 33C61 34 50 45 48 61"/><path d="M48 66C49 76 45 84 39 90M47 77C34 79 25 74 22 65C34 64 43 68 47 77Z"/></g>'
$name=Outline 'Giovanna Bini' 'Baskerville Old Face' 46 108 14
$descriptor=Outline 'P S I C O L O G A' 'Segoe UI' 17 111 68
# Accent in PSICOLOGA is outlined separately to retain a fully vector asset.
$descriptor=Outline ('P S I C '+[char]0x00D3+' L O G A') 'Segoe UI' 17 111 68
foreach($variant in @(@('logo','#425D55','#98766E'),@('header','#425D55','#98766E'),@('light','#F8F5EF','#DCC1B3'))){
  $svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 104" role="img" aria-labelledby="title"><title id="title">Giovanna Bini '+[char]0x2014+' Psic'+[char]0x00F3+'loga</title><g color="'+$variant[2]+'">'+$flower+'</g><g fill="'+$variant[1]+'">'+$name+$descriptor+'</g></svg>'
  [IO.File]::WriteAllText((Join-Path $target ('giovanna-'+$variant[0]+'.svg')),$svg,[Text.UTF8Encoding]::new($false))
}
[IO.File]::WriteAllText((Join-Path $target 'giovanna-symbol.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 104" role="img" aria-label="Flor delicada de Giovanna Bini" color="#AD8880">'+$flower+'</svg>',[Text.UTF8Encoding]::new($false))