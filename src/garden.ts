// Titik tumpu, sudut ayun, dan kontur pada koordinat asli joglo.webp (1536 x 1024).
// Kontur menggunakan pasangan x y absolut. Garis kayu dan tangkai tidak ikut dipotong.
type Detail = [x: number, y: number, angle: number, outline: string]

const details: Detail[] = [
  // Bunga dan daun di dahan kiri atas
  [78, 83, -4, 'M17 61 Q21 34 48 42 Q61 0 84 38 Q121 17 118 57 Q149 60 145 89 Q142 115 105 105 Q94 146 66 127 L57 112 Q25 139 17 109 L24 89 Q4 82 17 61Z'],
  [128, 21, 4.6, 'M82 0 L164 0 Q170 18 147 29 L140 43 Q113 50 107 31 Q77 22 82 0Z'],
  [187, 41, -5.2, 'M143 39 Q151 22 166 24 Q159 2 181 0 L202 0 L203 15 Q234 5 224 36 Q240 53 208 58 Q205 94 171 72 Q131 73 143 39Z'],
  [249, 85, 4.3, 'M202 78 Q207 48 234 53 Q255 23 267 66 Q298 61 288 89 L274 101 Q274 129 250 121 Q238 138 226 110 Q208 120 201 100Z'],
  [307, 114, -6, 'M279 112 Q266 85 300 92 Q324 80 325 101 Q354 112 317 127 Q304 147 292 129Z'],
  [320, 147, 5.3, 'M298 139 Q305 124 319 129 Q326 113 337 132 Q355 144 333 153 Q337 182 315 167 Q289 187 298 151Z'],
  [187, 113, -5, 'M185 110 Q235 117 199 176 Q191 159 185 142Z'],
  [237, 145, 6, 'M235 143 Q269 124 291 184 Q265 163 241 155Z'],
  [237, 167, -5, 'M235 164 Q265 181 247 225 Q223 193 235 164Z'],
  [51, 219, 4.8, 'M28 213 Q29 190 49 198 Q66 179 68 201 Q91 219 63 224 Q72 249 48 235 L35 238Z'],
  [108, 260, -4.8, 'M63 258 Q66 238 85 238 Q85 204 113 224 Q140 210 132 243 Q161 247 141 273 Q129 308 106 293 Q88 307 88 274 Q61 279 63 258Z'],
  [163, 267, 4, 'M134 249 Q125 224 151 235 L156 219 Q176 214 182 250 Q198 277 184 293 Q164 314 142 290 L122 269Z'],
  [192, 254, -5.3, 'M176 240 Q181 207 202 232 L205 245 Q234 255 211 274 L185 282 Q172 262 176 240Z'],
  [200, 318, 4, 'M164 318 Q155 296 181 292 Q195 265 213 292 Q250 298 225 320 Q246 345 211 345 Q198 359 180 342 L175 327Z'],
  [161, 344, -6.2, 'M158 342 Q191 353 167 393 Q155 371 158 342Z'],
  [179, 347, 6, 'M178 344 Q221 352 205 401 Q181 378 178 344Z'],
  [244, 361, -5.8, 'M219 360 Q219 342 239 345 Q249 327 257 348 Q278 352 256 366 Q276 391 243 379 Q219 383 219 360Z'],

  // Sisi kanan atas
  [1287, 60, 5.5, 'M1289 59 Q1251 56 1264 128 Q1277 103 1289 59Z'],
  [1308, 64, -6.4, 'M1307 62 Q1287 78 1312 114 Q1324 87 1307 62Z'],
  [1334, 30, 5, 'M1306 37 Q1305 21 1319 24 Q1309 6 1332 14 Q1342 0 1355 17 Q1364 37 1341 40 Q1336 64 1324 46Z'],
  [1391, 152, -4.4, 'M1357 139 Q1362 125 1381 127 Q1402 96 1419 126 Q1442 144 1412 165 Q1414 192 1381 180 Q1353 185 1357 162Z'],
  [1434, 147, 4.5, 'M1410 135 Q1397 105 1428 116 Q1452 101 1468 129 Q1486 160 1457 167 Q1426 195 1405 165Z'],
  [1497, 149, -4.9, 'M1465 158 Q1454 126 1480 128 Q1486 91 1515 119 Q1534 106 1536 135 L1536 176 Q1525 182 1513 171 Q1487 201 1478 163Z'],
  [1317, 221, 5.5, 'M1286 220 Q1291 199 1307 207 Q1317 170 1334 197 Q1362 191 1342 222 Q1353 252 1327 243 Q1302 259 1299 232Z'],
  [1377, 220, -4.3, 'M1339 216 Q1343 203 1359 202 Q1357 172 1383 189 Q1415 173 1405 208 Q1428 236 1395 242 Q1403 273 1378 265 Q1356 265 1358 240 Q1339 244 1339 216Z'],
  [1423, 214, 4.8, 'M1394 207 Q1386 182 1413 180 Q1435 157 1447 186 Q1477 190 1464 211 Q1467 233 1442 226 Q1439 259 1414 241 Q1394 242 1394 207Z'],
  [1434, 249, -5.6, 'M1437 246 Q1385 263 1403 331 Q1447 295 1437 246Z'],
  [1503, 347, 5, 'M1479 343 Q1478 325 1496 330 Q1507 315 1516 333 Q1545 334 1524 352 Q1527 380 1505 361 Q1486 380 1487 356Z'],

  // Daun pisang dan kuntum di bagian bawah, bertumpu di pangkal masing-masing.
  [48, 534, -2.1, 'M10 540 Q19 462 112 400 Q148 384 177 399 Q165 480 81 555 L55 537Z'],
  [63, 690, 1.55, 'M59 692 Q98 619 174 602 Q281 570 306 652 Q267 626 245 637 Q222 631 190 664 Q155 672 123 690 L87 700Z'],
  [144, 713, -2.6, 'M132 718 Q183 642 246 706 Q210 691 185 724 L177 736Z'],
  [51, 570, 5.5, 'M21 561 Q27 544 40 548 Q50 525 67 547 Q91 547 80 571 L63 580 Q43 607 31 582Z'],
  [89, 590, -5.8, 'M57 579 Q64 555 92 579 Q124 552 117 584 Q135 603 106 601 Q103 636 82 607 Q52 609 57 579Z'],
  [137, 552, 5, 'M108 547 Q104 530 127 532 Q142 518 147 541 Q167 557 148 560 Q159 589 133 574 Q120 582 117 562Z'],
  [334, 868, 3.4, 'M334 868 Q330 800 421 803 Q385 814 354 859 Q408 809 436 873 Q388 841 341 878Z'],
  [1449, 425, 2.9, 'M1423 426 Q1418 366 1478 328 Q1486 384 1476 427 L1451 420Z'],
  [1417, 674, -1.7, 'M1428 670 Q1419 579 1354 551 Q1263 515 1238 587 Q1263 563 1289 574 Q1302 606 1331 617 L1373 650 Q1396 684 1428 670Z'],
  [1414, 729, 1.6, 'M1417 727 Q1378 631 1266 628 Q1182 615 1168 674 Q1195 652 1221 665 Q1256 697 1300 702 Q1350 740 1389 741Z'],
  [1448, 450, -5.6, 'M1415 444 Q1425 411 1443 428 Q1466 412 1472 437 Q1491 453 1464 469 Q1430 488 1425 460Z'],
  [1482, 469, 5.3, 'M1456 459 Q1453 436 1474 448 Q1492 422 1500 456 Q1521 474 1493 478 Q1494 512 1472 490 Q1450 494 1456 459Z'],
  [1503, 588, -5.4, 'M1474 586 Q1478 552 1498 574 Q1518 554 1523 582 Q1543 595 1521 605 Q1504 622 1497 602 Q1468 624 1474 586Z'],
  [1216, 798, -5, 'M1193 785 Q1204 769 1215 782 Q1236 763 1233 788 Q1263 802 1233 810 Q1216 831 1202 811Z'],

  // Anggrek dan peoni di latar depan
  [112, 782, 3.6, 'M34 774 Q30 733 79 722 Q94 664 132 719 Q178 709 186 751 Q194 777 159 798 Q178 842 135 816 L116 807 Q90 844 60 808 Q31 800 34 774Z'],
  [57, 868, -4.5, 'M6 847 Q18 808 45 816 Q64 789 88 815 Q130 822 104 859 Q125 895 79 890 Q44 911 30 899 Q5 911 17 879Z'],
  [108, 945, 4.9, 'M50 941 Q54 907 84 914 Q92 883 115 898 Q131 903 125 916 Q156 901 165 940 Q157 978 121 965 Q104 986 88 962 Q57 974 50 941Z'],
  [270, 934, -2.4, 'M143 900 Q146 849 187 852 Q199 800 268 822 L278 839 Q326 812 337 873 Q386 868 365 928 L350 948 Q391 970 368 996 Q331 1020 303 1009 L298 1024 L242 1024 L241 997 Q210 1011 161 984 L177 943 Q139 925 143 900Z'],
  [1386, 793, -4.7, 'M1339 778 Q1343 742 1387 734 Q1439 702 1437 751 Q1453 795 1420 816 Q1403 853 1382 815 Q1322 831 1339 799Z'],
  [1478, 815, 4, 'M1430 807 Q1431 755 1465 759 Q1484 721 1501 773 Q1526 778 1536 799 L1536 841 L1514 846 Q1517 894 1469 851 Q1421 852 1430 807Z'],
  [1307, 912, 2.45, 'M1179 911 Q1167 866 1201 859 Q1218 821 1253 843 Q1261 810 1306 816 Q1343 801 1354 832 Q1380 826 1391 862 Q1456 861 1418 925 L1404 934 Q1439 975 1379 984 Q1322 979 1316 965 Q1264 1014 1198 986 Q1193 964 1223 948Z'],
  [1153, 978, -4, 'M1077 977 Q1076 938 1113 935 Q1120 879 1162 914 Q1202 898 1226 952 Q1227 980 1205 988 L1191 1024 L1095 1024 L1108 1006 Q1079 1006 1077 977Z'],
]

// Gambar setiap potongan sekali pada kanvas kecil. Selanjutnya hanya transform CSS
// yang berubah, tanpa menggambar ulang seluruh pemandangan pada tiap bingkai.
function makePiece(image: HTMLImageElement, [x, y, angle, outline]: Detail, index: number) {
  const points = Array.from(outline.matchAll(/(\d+) (\d+)/g))
  const xs = points.map(point => Number(point[1]))
  const ys = points.map(point => Number(point[2]))
  const left = Math.min(...xs) - 4
  const top = Math.min(...ys) - 4
  const piece = document.createElement('canvas')
  piece.width = Math.max(...xs) + 4 - left
  piece.height = Math.max(...ys) + 4 - top
  const ctx = piece.getContext('2d')
  if (!ctx) return

  ctx.translate(-left, -top)
  ctx.shadowColor = 'black'
  ctx.shadowBlur = 3
  ctx.fill(new Path2D(outline))
  ctx.shadowBlur = 0
  ctx.globalCompositeOperation = 'source-in'
  ctx.drawImage(image, 0, 0)

  piece.className = 'botanical'
  if (y <= 420) piece.classList.add('botanical--top')
  const style = piece.style
  style.left = `${left / image.width * 100}%`
  style.top = `${top / image.height * 100}%`
  style.width = `${piece.width / image.width * 100}%`
  style.height = `${piece.height / image.height * 100}%`
  style.transformOrigin = `${(x - left) / piece.width * 100}% ${(y - top) / piece.height * 100}%`
  style.setProperty('--angle', `${angle}deg`)
  style.setProperty('--period', `${6 + (index * 1.73) % 4.5}s`)
  style.setProperty('--phase', `${-index * 1.41}s`)
  return piece
}

export function animateGarden() {
  if (!('IntersectionObserver' in window) || !('Path2D' in window)) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const layers = document.querySelectorAll<HTMLElement>('[data-art]')
  const image = new Image()
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      const art = target.getAttribute('data-art')
      target.toggleAttribute('data-active', isIntersecting)
      if (!isIntersecting || target.childElementCount || reduced.matches) continue
      details.forEach((detail, index) => {
        const [x, y] = detail
        if (art === 'left' && x > 768) return
        if (art === 'right' && x < 768) return
        if (art === 'top' && y > 420) return
        const piece = makePiece(image, detail, index)
        if (piece) target.append(piece)
      })
    }
  })

  function syncMotion() {
    observer.disconnect()
    if (reduced.matches) {
      layers.forEach(layer => layer.replaceChildren())
    } else {
      layers.forEach(layer => observer.observe(layer))
    }
  }

  image.onload = () => {
    // Pertahankan latar statis bila ilustrasi diganti dengan ukuran lain.
    if (image.width !== 1536 || image.height !== 1024) return
    syncMotion()
    reduced.addEventListener('change', syncMotion)
  }
  image.src = '/joglo.webp'
}
