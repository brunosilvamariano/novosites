Add-Type -AssemblyName System.Drawing
$target = Join-Path $PSScriptRoot '../public/brand/paulo-melo-lopes'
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
$tree=[IO.File]::ReadAllText((Join-Path $PSScriptRoot '../tmp/paulo-tree-markup.txt'))
$symbol='<g transform="translate(0 4) scale(.65)">'+$tree+'</g>'
$name=Outline 'Paulo Melo Lopes' 'Arial' 27 76 8 1
$subtitle=Outline 'Psicologia e Psicoterapia' 'Arial' 17 77 40
foreach($variant in @(@('paulo-logo','#20384E'),@('paulo-logo-white','#FFFFFF'))){
  $svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 80" color="'+$variant[1]+'" role="img" aria-label="Paulo Melo Lopes, Psicologia e Psicoterapia">'+$symbol+'<g fill="currentColor">'+$name+$subtitle+'</g></svg>'
  [IO.File]::WriteAllText((Join-Path $target ($variant[0]+'.svg')),$svg,[Text.UTF8Encoding]::new($false))
}
[IO.File]::WriteAllText((Join-Path $target 'paulo-symbol.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" color="#20384E">'+$tree+'</svg>',[Text.UTF8Encoding]::new($false))