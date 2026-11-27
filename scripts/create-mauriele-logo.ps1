Add-Type -AssemblyName System.Drawing
$target = Join-Path $PSScriptRoot '../public/brand/mauriele-mendes'
[System.IO.Directory]::CreateDirectory($target) | Out-Null
function Outline($text, $family, $size, $x, $y, $style=0) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $f = New-Object System.Drawing.FontFamily($family)
  $p.AddString($text,$f,$style,$size,[System.Drawing.PointF]::new($x,$y),[System.Drawing.StringFormat]::GenericTypographic)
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
$symbol=[IO.File]::ReadAllText((Join-Path $PSScriptRoot '../tmp/mauriele-symbol-markup.txt'))
$name=Outline 'Mauriele Mendes' 'Baskerville Old Face' 31 88 10
$subtitle=Outline ('P S I C '+[char]0x00D3+' L O G A') 'Segoe UI' 12.5 92 53
$svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 80" role="img" aria-label="Mauriele Mendes, Psic'+[char]0x00F3+'loga">'+$symbol+'<g fill="#493A3B">'+$name+$subtitle+'</g></svg>'
[IO.File]::WriteAllText((Join-Path $target 'mauriele-logo.svg'),$svg,[Text.UTF8Encoding]::new($false))