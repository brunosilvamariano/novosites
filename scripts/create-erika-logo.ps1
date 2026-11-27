Add-Type -AssemblyName System.Drawing
$target = Join-Path $PSScriptRoot '../public/brand/erika-marques'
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
# Two gently unfolding forms evoke care and connection, with a fine enclosing arc.
$symbol='<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M38 57C17 49 10 29 22 14C37 20 43 37 38 57Z" stroke="currentColor" stroke-width="1.55"/><path d="M43 57C64 49 71 29 59 14C44 20 38 37 43 57Z" stroke="currentColor" stroke-width="1.55"/><path d="M26 25C31 36 36 47 40 61M55 25C50 36 45 47 40 61" stroke="currentColor" stroke-width=".8"/><path d="M14 50C20 72 60 76 69 50" stroke="#A58A63" stroke-width="1.15"/><path d="M40 61V69" stroke="currentColor" stroke-width="1.1"/></g>'
$name=Outline ([char]0x00C9+'rika Marques') 'Baskerville Old Face' 34 90 10
$subtitle=Outline ('P S I C '+[char]0x00D3+' L O G A') 'Segoe UI' 12.5 94 53
foreach($variant in @(@('erika-logo','#194954'),@('erika-logo-white','#FAF8F3'))){
  $svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80" color="'+$variant[1]+'" role="img" aria-labelledby="title"><title id="title">'+[char]0x00C9+'rika Marques '+[char]0x2014+' Psic'+[char]0x00F3+'loga</title>'+$symbol+'<g fill="currentColor">'+$name+$subtitle+'</g></svg>'
  [IO.File]::WriteAllText((Join-Path $target ($variant[0]+'.svg')),$svg,[Text.UTF8Encoding]::new($false))
}
[IO.File]::WriteAllText((Join-Path $target 'erika-symbol.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" color="#194954">'+$symbol+'</svg>',[Text.UTF8Encoding]::new($false))