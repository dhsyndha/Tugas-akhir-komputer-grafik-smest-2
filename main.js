(function(){
    const tabBar = document.querySelector('.tab-bar');
    const contentArea = document.querySelector('.content-area');
    const dashItems = document.querySelectorAll('.dash-item');

    const tabs = [];
    let tabIdCounter = 0;
    let selectedTabId = null;
    
	//nyimpen hasil diatas
	function createTab(id, title) {
      const tab = document.createElement('div');
      tab.className = 'tab';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', 'false');
      tab.dataset.id = id;
      tab.title = title;

      
 // bikin tempat buat nama tab
      const textNode = document.createElement('span');
      textNode.textContent = title;
      tab.appendChild(textNode);
      
//bikin tombol x buat hapus tab di atas
      const closeBtn = document.createElement('button');
      closeBtn.className = 'close-btn';
      closeBtn.setAttribute('aria-label', 'Close tab ' + title);
      closeBtn.innerHTML = '&times;';
      tab.appendChild(closeBtn);
      
//kalau kita pencet x di slh 1 hal, hal yg di pilih bkal ketutup
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeTab(id);
      });

      tab.addEventListener('click', () => {
        selectTab(id);
      });

      return tab;
    }


    
//kalo id sma tab yg di tampilin sma dia bakal kehapus, tapi kalo tab yg di cari gada ya gaush diapa2in
    function closeTab(id) {
      const index = tabs.findIndex(t => t.id === id);
      if(index === -1) return;
      const tabObj = tabs[index];
      tabBar.removeChild(tabObj.element);
      tabs.splice(index, 1);

	  // kalo tab di hapus tampilan dri tab yg di hapus ikut ke hapus
      if (selectedTabId === id) {
        selectedTabId = null;
        // kalo hapus tab yg kita buka dia bakal langsung ke hal samping
        const nextTab = tabs[index] || tabs[index - 1];

      if (nextTab) {
        selectTab(nextTab.id);
      } else {
      // kalo udah ga ada tab sama sekali
        contentArea.innerHTML = "<p>Silakan pilih pertemuan di sebelah kiri untuk melihat materi.</p>";
        } 
        
      }
    }

    //nyamain isi konten sesuai tab yg dipilih
    function selectTab(id) {
      if(selectedTabId === id) return;
      selectedTabId = id;
      
      tabs.forEach(t => {
        if(t.id === id) {
          t.element.classList.add('selected');
          t.element.setAttribute('aria-selected', 'true');
          //t.element.setAttribute('tabindex', '0');
          t.element.scrollIntoView({behavior: 'smooth', inline: 'center'}); // langsung scroll ngikut
          contentArea.innerHTML = pertemuanContent[t.title] || "<p>Konten belum tersedia.</p>";
          //if (t.title === "Pertemuan 1") {
            //renderChart?.();
          //}
          if (t.title === "Pertemuan 6") {
            initPewarnaanGraf(contentArea); // ⬅️ Aktifkan logika pewarnaan di sini
          }
        if (t.title === "Pertemuan 7") {
          const interval = setInterval(() => {
            const canvas = document.getElementById("kanvas7");
            if (canvas && typeof window.gambarAwal === 'function') {
              window.gambarAwal(); // panggil hanya jika canvas-nya sudah masuk DOM
              clearInterval(interval); // stop loop
            }
          }, 50); // cek tiap 50ms
        }
        if (t.title === "Pertemuan 9") {
              drawDilatasi9?.();  // <-- Panggil animasiOrang di sini
            }

        if (t.title === "Pertemuan 10") {
                    drawCustomLine?.();  // <-- Panggil animasiOrang di sini
                  }
        if (t.title === "Pertemuan 11") {
          requestAnimationFrame(() => {
            // atau langsung tunggu 1-2 tick
            setTimeout(() => {
              // elemen DOM udah siap di sini
            }, 100);
          });
        }
        if (t.title === "Pertemuan 11") {
          const interval = setInterval(() => {
            const canvas = document.getElementById("kanvas11");
            const jenis = document.getElementById("jenis");
            const penjelasan11 = document.getElementById("penjelasan11");
            const gambar11 = document.getElementById("gambar11");
            const label11 = document.getElementById("label11");
            const fallback = document.getElementById("fallback");

            if (!canvas || !jenis || !penjelasan11 || !gambar11 || !label11 || !fallback) return;

            clearInterval(interval); // stop looping

            const ctx = canvas.getContext("2d");

            gambar11.onerror = function () {
              fallback.textContent = "⚠️ Gambar tidak bisa dimuat. Pastikan file atau folder benar.";
            };

            window.tampilkan = function(alias) {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              fallback.textContent = "";

              if (alias === "fxaa") {
                ctx.strokeStyle = "rgba(0,0,0,0.4)";
                for (let i = 0; i < 5; i++) {
                  ctx.beginPath();
                  ctx.moveTo(50, 30 + i * 30);
                  ctx.lineTo(350, 30 + i * 30 + 1);
                  ctx.stroke();
                }
                gambar11.src = "fxaa.jpg";
                label11.textContent = "FXAA vs Non-Antialias";
                penjelasan11.innerHTML = `
                  <h3>FXAA (Fast Approximate Anti-Aliasing)</h3>
                  <p>🟢 FXAA bekerja setelah gambar selesai dibuat.</p>
                  <p>🟢 Ia mencari bagian tepi yang bergerigi, lalu diburamkan sedikit agar terlihat halus.</p>
                  <p>👍 Cepat dan ringan dijalankan.</p>
                  <p>👎 Kadang hasilnya sedikit buram.</p>
                `;
              } else if (alias === "msaa") {
                ctx.strokeStyle = "#000";
                ctx.beginPath();
                ctx.moveTo(50, 50);
                ctx.lineTo(350, 100);
                ctx.stroke();
                gambar11.src = "msaa.jpg";
                label11.textContent = "MSAA 4x vs Tanpa";
                penjelasan11.innerHTML = `
                  <h3>MSAA (Multisample Anti-Aliasing)</h3>
                  <p>🟢 MSAA bekerja saat proses menggambar objek.</p>
                  <p>🟢 Ia mengambil beberapa titik di tepi garis, lalu dirata-ratakan untuk membuat garis lebih halus.</p>
                  <p>👍 Hasilnya lebih tajam dari FXAA.</p>
                  <p>👎 Hanya bagian pinggir yang halus, lebih berat dari FXAA.</p>
                `;
              } else if (alias === "txaa") {
                ctx.strokeStyle = "rgba(0,0,0,0.7)";
                for (let i = 0; i < 3; i++) {
                  ctx.beginPath();
                  ctx.moveTo(50, 40 + i * 15);
                  ctx.lineTo(350, 80 + i * 15);
                  ctx.stroke();
                }
                gambar11.src = "txaa.png";
                label11.textContent = "TXAA Sample vs Tanpa";
                penjelasan11.innerHTML = `
                  <h3>TXAA (Temporal Anti-Aliasing)</h3>
                  <p>🟢 TXAA gabungkan MSAA dan informasi dari gambar sebelumnya.</p>
                  <p>🟢 Cocok untuk gerakan di video atau game supaya garis tidak patah-patah.</p>
                  <p>👍 Hasil sangat halus.</p>
                  <p>👎 Bisa jadi agak buram, dan lebih berat dijalankan.</p>
                `;
              }
            };

            jenis.addEventListener("change", () => {
              window.tampilkan?.(jenis.value);
            });

            window.tampilkan("fxaa");
            }, 100); // ngecek tiap 100ms sampai elemen muncul
          }

            if (t.title === "Pertemuan 13") {
            initPert13?.();
          }
           if (t.title === "Pertemuan 12") {
            initPert12?.();
          }

          if (t.title === "Pertemuan 14") {
            animasiOrang?.();  // <-- Panggil animasiOrang di sini
          }
            } else {
              t.element.classList.remove('selected');
              t.element.setAttribute('aria-selected', 'false');
              //t.element.setAttribute('tabindex', '-1');
            }
          });
        }

    //setiap pencet daftar pertemua die bakal mikir itu udh  ada blm tabnya, klo blm bkin tab bru + di tmpilin, tpi klo udh ad ya tinggal  lngsng ke hal itu aja
    function addOrSelectTab(title) {
      const tabExists = tabs.find(t => t.title === title);
      if (tabExists) {
        selectTab(tabExists.id);
      } else {
        const id = 'tab-' + (++tabIdCounter);
        const tabEl = createTab(id, title);
        tabBar.appendChild(tabEl);
        const newTab = { id, title, element: tabEl };
        tabs.push(newTab);
        selectTab(id);
      }
    }

    contentArea.innerHTML = "<p>Silakan pilih pertemuan di sebelah kiri untuk melihat materi.</p>";
    dashItems.forEach(item => {
      item.addEventListener('click', () => {
        const title = item.getAttribute('data-item');
        addOrSelectTab(title); // klo blm ada tab jdul itu ya dibikin ko ada tmpilin aja
      }); 
    });


        //pert 2
      // rgb ke hsv
      window.konversi = function () {
      let R = Number(document.getElementById("r").value);
      let G = Number(document.getElementById("g").value);
      let B = Number(document.getElementById("b").value);

      if (R < 0 || R > 255 || G < 0 || G > 255 || B < 0 || B > 255) {
        alert("Masukkan nilai antara 0 sampai 255!");
        return;
      }

      let Rn = R / 255;
      let Gn = G / 255;
      let Bn = B / 255;

      let Cmax = Math.max(Rn, Gn, Bn);
      let Cmin = Math.min(Rn, Gn, Bn);
      let delta = Cmax - Cmin;

      let H = 0;
      if (delta === 0) {
        H = 0;
      } else if (Cmax === Rn) {
        H = 60 * (((Gn - Bn) / delta) % 6);
      } else if (Cmax === Gn) {
        H = 60 * (((Bn - Rn) / delta) + 2);
      } else {
        H = 60 * (((Rn - Gn) / delta) + 4);
      }
      if (H < 0) H += 360;

      let S = Cmax === 0 ? 0 : delta / Cmax;
      let V = Cmax;

      document.getElementById("output").textContent = 
`🔵 Konversi RGB ke HSV
Input: R=${R}, G=${G}, B=${B}
Rn = ${Rn.toFixed(2)}, Gn = ${Gn.toFixed(2)}, Bn = ${Bn.toFixed(2)}
Cmax = ${Cmax.toFixed(2)}, Cmin = ${Cmin.toFixed(2)}, delta = ${delta.toFixed(2)}

Rumus H:
Jika delta = 0 → H = 0
Jika Cmax = R → H = 60 × ((G - B) / delta) % 6
Jika Cmax = G → H = 60 × ((B - R) / delta + 2)
Jika Cmax = B → H = 60 × ((R - G) / delta + 4)

H = ${H.toFixed(2)}°
S = ${S.toFixed(2)}
V = ${V.toFixed(2)}`;

      document.getElementById("previewWarna").style.backgroundColor = `rgb(${R}, ${G}, ${B})`;
    };

    window.hsvKeRgb = function () {
      let H = parseFloat(document.getElementById("h").value);
      let S = parseFloat(document.getElementById("s").value);
      let V = parseFloat(document.getElementById("v").value);

      if (H < 0 || H > 360 || S < 0 || S > 1 || V < 0 || V > 1) {
        alert("H: 0-360°, S dan V: 0.0 - 1.0");
        return;
      }

      let C = V * S;
      let X = C * (1 - Math.abs((H / 60) % 2 - 1));
      let m = V - C;

      let Rp, Gp, Bp;

      if (H < 60) [Rp, Gp, Bp] = [C, X, 0];
      else if (H < 120) [Rp, Gp, Bp] = [X, C, 0];
      else if (H < 180) [Rp, Gp, Bp] = [0, C, X];
      else if (H < 240) [Rp, Gp, Bp] = [0, X, C];
      else if (H < 300) [Rp, Gp, Bp] = [X, 0, C];
      else [Rp, Gp, Bp] = [C, 0, X];

      let R = Math.round((Rp + m) * 255);
      let G = Math.round((Gp + m) * 255);
      let B = Math.round((Bp + m) * 255);

      document.getElementById("output-hsv").textContent = 
`🔁 Konversi HSV ke RGB
Input: H=${H}°, S=${S}, V=${V}
C = V × S = ${C.toFixed(2)}
X = C × (1 - |(H / 60 mod 2) - 1|) = ${X.toFixed(2)}
m = V - C = ${V.toFixed(2)} - ${C.toFixed(2)} = ${m.toFixed(2)}

R = ${R}
G = ${G}
B = ${B}`;

      document.getElementById("preview-hsv").style.backgroundColor = `rgb(${R}, ${G}, ${B})`;
    };

      //pertemuan 3 

      //titik
      window.gambarTitikKartesius = function () {
      const canvas = document.getElementById("canvasKartesius");
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const scale = 20; // 1 unit = 20px

      // Gambar sumbu X dan Y
      ctx.strokeStyle = "#000";
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(canvas.width, centerY);
      ctx.moveTo(centerX, 0);
      ctx.lineTo(centerX, canvas.height);
      ctx.stroke();

      // Gambar grid
      ctx.strokeStyle = "#ccc";
      for (let x = 0; x <= canvas.width; x += scale) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += scale) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Ambil data titik dari input
      const titik = [
        { label: "A", x: parseFloat(document.getElementById("ax").value), y: parseFloat(document.getElementById("ay").value) },
        { label: "B", x: parseFloat(document.getElementById("bx").value), y: parseFloat(document.getElementById("by").value) },
        { label: "C", x: parseFloat(document.getElementById("cx").value), y: parseFloat(document.getElementById("cy").value) },
        { label: "D", x: parseFloat(document.getElementById("dx").value), y: parseFloat(document.getElementById("dy").value) },
        { label: "E", x: parseFloat(document.getElementById("ex").value), y: parseFloat(document.getElementById("ey").value) },
      ];

      // Gambar titik dan simpan penjelasan konversi
      ctx.fillStyle = "blue";
      ctx.font = "14px Arial";

      let detailKonversi = "";
      titik.forEach(t => {
        const canvasX = centerX + t.x * scale;
        const canvasY = centerY - t.y * scale;

        ctx.beginPath();
        ctx.arc(canvasX, canvasY, 4, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillText(t.label, canvasX + 5, canvasY - 5);

        detailKonversi += `  ${t.label} = (${t.x}, ${t.y}) → canvasX = ${centerX} + (${t.x} × ${scale}) = ${canvasX}, canvasY = ${centerY} - (${t.y} × ${scale}) = ${canvasY}\n`;
      });

      // Tampilkan penjelasan cara kerja dan konversi
      const penjelasan = document.getElementById("penjelasanKartesius");
  penjelasan.innerText = `🔷 Cara Kerja Visualisasi Titik Kartesius

Titik-titik A sampai E digambar berdasarkan sistem koordinat kartesius (bidang 2D).

📌 Skala: 1 unit = 20 piksel
📌 Titik tengah canvas (${centerX}, ${centerY}) dianggap sebagai titik (0, 0)
📌 Koordinat kanvas:
   - Arah kanan  = sumbu X positif
   - Arah kiri   = sumbu X negatif
   - Arah atas   = sumbu Y positif
   - Arah bawah  = sumbu Y negatif

📐 Rumus Konversi:
  canvasX = centerX + (x * scale)
  canvasY = centerY - (y * scale)

📍 Konversi Titik:
${detailKonversi}`;
};

      //garis
        function garisKoordinat(ctx, mode, xVal, yVal, zVal) {
    const centerX = 200;
    const centerY = 200;

    ctx.clearRect(0, 0, 400, 400);
    ctx.lineWidth = 1.5;
    ctx.font = "14px Arial";
    ctx.fillStyle = "red";
    ctx.strokeStyle = "#000";

    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(400, centerY);
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, 400);
    ctx.strokeStyle = "lightgray";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX - xVal, centerY);
    ctx.lineTo(centerX + xVal, centerY);
    ctx.strokeStyle = "#000";
    ctx.stroke();
    ctx.fillText(`X (${-xVal})`, centerX - xVal - 35, centerY - 5);
    ctx.fillText(`X (${xVal})`, centerX + xVal + 5, centerY - 5);

    if (mode === "default") {
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX - yVal, centerY + yVal);
      ctx.stroke();
      ctx.fillText(`Y (${yVal})`, centerX - yVal - 40, centerY + yVal + 5);
    } else if (mode === "yUp") {
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX, centerY - yVal);
      ctx.stroke();
      ctx.fillText(`Y (${yVal})`, centerX - 30, centerY - yVal - 5);
    }

    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    if (mode === "default" || mode === "yUp") {
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + zVal, centerY - zVal);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillText(`Z (${zVal})`, centerX + zVal + 5, centerY - zVal - 5);
    } else if (mode === "zUp") {
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX, centerY - zVal);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillText(`Z (${zVal})`, centerX - 30, centerY - zVal - 5);
    }
  }

  function garis() {
  const mode = document.getElementById("mode").value;
  const ctx = document.getElementById("kanvas").getContext("2d");

  const xVal = parseInt(document.getElementById("inputX").value);
  const yVal = parseInt(document.getElementById("inputY").value);
  const zVal = parseInt(document.getElementById("inputZ").value);

  garisKoordinat(ctx, mode, xVal, yVal, zVal);

  const penjelasan = document.getElementById("penjelasan");

  const wrapper = document.createElement("div");
  wrapper.className = "output-algo";

  const pre = document.createElement("pre");
  const code = document.createElement("code");

  let teks = `🔷 Cara Kerja Visualisasi\n\nVisualisasi ini menggambarkan sistem koordinat 3D pada bidang 2D (canvas).\nPengguna menginput nilai X, Y, dan Z dari titik pusat (tengah canvas).\n\n`;

  if (mode === "default") {
    teks += `Mode: Default\n• Sumbu Y mengarah ke kiri-bawah.\n• Sumbu Z mengarah diagonal ke atas-kanan.\n\n`;
  } else if (mode === "zUp") {
    teks += `Mode: Z mengarah ke atas\n• Sumbu Z digambar vertikal ke atas.\n• Cocok untuk visualisasi ketinggian.\n\n`;
  } else if (mode === "yUp") {
    teks += `Mode: Y mengarah ke atas\n• Sumbu Y digambar vertikal ke atas.\n• Menyerupai sistem koordinat 2D pada canvas.\n\n`;
  }

  teks += `Setiap sumbu digambar sesuai nilai input. Misal X = 70,\nmaka garis X digambar sejauh 70 piksel ke kiri dan kanan dari pusat, dan dilabeli "X (70)"\ndan "X (-70)".\n\nGaris putus-putus digunakan untuk membedakan sumbu Z sebagai sumbu kedalaman.\nTitik pusat selalu berada di tengah canvas (200, 200).`;

  code.innerText = teks;

  pre.appendChild(code);
  wrapper.appendChild(pre);
  penjelasan.innerHTML = "";
  penjelasan.appendChild(wrapper);
}

  // Agar fungsi bisa dipanggil dari luar (HTML onclick)
  window.garis = garis;


      //brute froce line
      window.inputforum = function() {
        const titik = [
          { x: parseInt(document.getElementById("ba").value), y: parseInt(document.getElementById("bi").value) },
          { x: parseInt(document.getElementById("ta").value), y: parseInt(document.getElementById("ti").value) },
          { x: parseInt(document.getElementById("cu").value), y: parseInt(document.getElementById("ci").value) },
          { x: parseInt(document.getElementById("da").value), y: parseInt(document.getElementById("du").value) },
          { x: parseInt(document.getElementById("el").value), y: parseInt(document.getElementById("yi").value) },
          { x: parseInt(document.getElementById("fx").value), y: parseInt(document.getElementById("fy").value) },
          { x: parseInt(document.getElementById("gx").value), y: parseInt(document.getElementById("gy").value) }
        ];

        const maxX = 11;
        const maxY = 7;
        const grid = document.getElementById("grid");
        const xLabels = document.getElementById("x-labels");
        const yLabels = document.getElementById("y-labels");

        grid.innerHTML = "";
        xLabels.innerHTML = "";
        yLabels.innerHTML = "";

        for (let y = maxY; y >= 1; y--) {
          for (let x = 1; x <= maxX; x++) {
            const cell = document.createElement("div");
            cell.className = "cell";

            const circle = document.createElement("div");
            circle.className = "circle";

            if (titik.some(p => p.x === x && p.y === y)) {
              circle.classList.add("active");
            }

            cell.appendChild(circle);
            grid.appendChild(cell);
          }

          const yLabel = document.createElement("div");
          yLabel.textContent = y;
          yLabels.appendChild(yLabel);
        }

        for (let x = 1; x <= maxX; x++) {
          const xLabel = document.createElement("div");
          xLabel.textContent = x;
          xLabels.appendChild(xLabel);
        }
      }
      window.onload = function () {
          gambarLingkaran();
        };


    //pert4
 window.canvasY = function(val) {
      return 400 - val * scale;
    }
    const scale = 20;
    function drawGrid(ctx, width, height) {
      ctx.strokeStyle = "#eee";
      for (let x = 0; x <= width; x += scale) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += scale) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      ctx.strokeStyle = "#000";
      ctx.lineWidth = 2;

      // Sumbu X
      ctx.beginPath();
      ctx.moveTo(0, canvasY(0));
      ctx.lineTo(width, canvasY(0));
      ctx.stroke();

      // Sumbu Y
      ctx.beginPath();
      ctx.moveTo(scale * 0, 0);
      ctx.lineTo(scale * 0, height);
      ctx.stroke();
    }

    function plotSymmetricPoints(ctx, cx, cy, x, y, pointsArr, resultArr) {
      const deltas = [
        [x, y], [-x, y], [x, -y], [-x, -y],
        [y, x], [-y, x], [y, -x], [-y, -x]
      ];

      ctx.fillStyle = "orange";
      ctx.strokeStyle = "black";

      deltas.forEach(([dx, dy]) => {
        const px = (cx + dx) * scale;
        const py = canvasY(cy + dy);

        pointsArr.push([px, py]);

        ctx.beginPath();
        ctx.arc(px, py, 5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();

        resultArr.push(`(${cx + dx}, ${cy + dy})`);
      });
    }

     window.gambarLingkaran = function() {
      const cx = parseInt(document.getElementById("centerX").value);
      const cy = parseInt(document.getElementById("centerY").value);
      const r = parseInt(document.getElementById("radius").value);

      const canvas = document.getElementById("kanvas");
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawGrid(ctx, canvas.width, canvas.height);

      let x = 0;
      let y = r;
      let p = 1 - r;
      let k = 0;

      let output = `📘 Midpoint Circle Algorithm\n`;
      output += `Pusat: (${cx}, ${cy}) | r: ${r}\n`;
      output += `P0 = 1 - r = ${p}\n\n`;

      let curvePoints = [];

      // Titik awal
      let titikArr = [];
      plotSymmetricPoints(ctx, cx, cy, x, y, curvePoints, titikArr);
      output += `K${k}: x=${x}, y=${y}, P=${p}\nTitik: ${titikArr.join(', ')}\n\n`;

      while (x < y) {
        k++;
        x++;
        if (p < 0) {
          p += 2 * x + 1;
        } else {
          y--;
          p += 2 * x + 1 - 2 * y;
        }

        titikArr = [];
        plotSymmetricPoints(ctx, cx, cy, x, y, curvePoints, titikArr);
        output += `K${k}: x=${x}, y=${y}, P=${p}\nTitik: ${titikArr.join(', ')}\n\n`;
      }

      // Gambar garis yang menyambung semua titik
      ctx.beginPath();
      ctx.strokeStyle = "black";
      ctx.lineWidth = 2;

      curvePoints.sort((a, b) => {
        const angleA = Math.atan2(a[1] - canvasY(cy), a[0] - cx * scale);
        const angleB = Math.atan2(b[1] - canvasY(cy), b[0] - cx * scale);
        return angleA - angleB;
      });

      for (let i = 0; i < curvePoints.length; i++) {
        const [x, y] = curvePoints[i];
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();

      document.getElementById("output").innerText = output;
    }
    
    // pert 5
    window.hitungKurva = function() {
    const canvas = document.getElementById("bezierCanvas");
    const ctx = canvas.getContext("2d"); //gambar 2d
    ctx.clearRect(0, 0, canvas.width, canvas.height); // nyipin hal kosong buat nnti  hsilny kluar

    // ngambil smua input trus di ubah ke angka (parsefloat)
    const x0 = parseFloat(document.getElementById("x0").value);
    const y0 = parseFloat(document.getElementById("y0").value);
    const x1 = parseFloat(document.getElementById("x1").value);
    const y1 = parseFloat(document.getElementById("y1").value);
    const x2 = parseFloat(document.getElementById("x2").value);
    const y2 = parseFloat(document.getElementById("y2").value);
    const x3 = parseFloat(document.getElementById("x3").value);
    const y3 = parseFloat(document.getElementById("y3").value);
    const dt = parseFloat(document.getElementById("dt").value);
    
    // jarak antar titiknya
    const steps = Math.floor(1 / dt);
    document.getElementById("jumlahTitik").textContent = steps + 1;
    
    // dikosngin dlu jdi klo sblmny udh nyoba biar hasil yg sblmnya ga ttep muncul
    const tbody = document.querySelector("#tabelHasil tbody");
    tbody.innerHTML = "";
    
    //titik awalny
    ctx.beginPath();
    ctx.moveTo(x0, y0);
  
    // t nya tuh cmn bisa smpe 1 doang 0,01 - 1 gitu
    for (let i = 0; i <= steps; i++) {
        const t = i * dt;
        const xt = Math.pow(1 - t, 3) * x0 +
        3 * Math.pow(1 - t, 2) * t * x1 +
                  3 * (1 - t) * Math.pow(t, 2) * x2 +
                  Math.pow(t, 3) * x3;

        const yt = Math.pow(1 - t, 3) * y0 +
                  3 * Math.pow(1 - t, 2) * t * y1 +
                  3 * (1 - t) * Math.pow(t, 2) * y2 +
                  Math.pow(t, 3) * y3;

        ctx.lineTo(xt, yt); // munculin garis

        //penjelasannya jmlh titik
        const row = document.createElement("tr");
        row.innerHTML = `<td>${t.toFixed(2)}</td><td>${xt.toFixed(2)}</td><td>${yt.toFixed(2)}</td>`;
        tbody.appendChild(row);
    }

    // wrna grisnya
    ctx.strokeStyle = "blue";
    ctx.stroke();

    //gambar titik2nya
    ctx.fillStyle = "red";
    for (let i = 0; i <= steps; i++) {
        const t = i * dt;
        const xt = Math.pow(1 - t, 3) * x0 +
                  3 * Math.pow(1 - t, 2) * t * x1 +
                  3 * (1 - t) * Math.pow(t, 2) * x2 +
                  Math.pow(t, 3) * x3;

        const yt = Math.pow(1 - t, 3) * y0 +
        3 * Math.pow(1 - t, 2) * t * y1 +
        3 * (1 - t) * Math.pow(t, 2) * y2 +
        Math.pow(t, 3) * y3;
        
        ctx.beginPath();
        ctx.arc(xt, yt, 2.5, 0, 2 * Math.PI);
        ctx.fill();
      }

  // Pake nilai input dt juga sebagai tTarget
    const tTarget = dt;
    if (tTarget >= 0 && tTarget <= 1) { //yg bisa di itung cmn 0 - 1 klo lbh kgk bs diitung
      const u = 1 - tTarget; // simpen aj pke u
      const termsX = [
        `${(u ** 3).toFixed(3)}*${x0}`,// btasin diblkang , 3 zngkz
        `${(3 * u ** 2 * tTarget).toFixed(3)}*${x1}`,
        `${(3 * u * tTarget ** 2).toFixed(3)}*${x2}`,
        `${(tTarget ** 3).toFixed(3)}*${x3}`
      ];
      const termsY = [
        `${(u ** 3).toFixed(3)}*${y0}`,
        `${(3 * u ** 2 * tTarget).toFixed(3)}*${y1}`,
        `${(3 * u * tTarget ** 2).toFixed(3)}*${y2}`,
        `${(tTarget ** 3).toFixed(3)}*${y3}`
      ];

      // penjelasan haisl rumus
      const x = u ** 3 * x0 + 3 * u ** 2 * tTarget * x1 + 3 * u * tTarget ** 2 * x2 + tTarget ** 3 * x3;
      const y = u ** 3 * y0 + 3 * u ** 2 * tTarget * y1 + 3 * u * tTarget ** 2 * y2 + tTarget ** 3 * y3;

    const penjelasanHTML = `
    <strong>Maka langkah perhitungan untuk X:</strong>
    <pre>
X = (1-${tTarget})^3 * ${x0} 
  + 3*(1-${tTarget})^2 * ${tTarget} * ${x1} 
  + 3*(1-${tTarget}) * ${tTarget}^2 * ${x2} 
  + ${tTarget}^3 * ${x3}

X = ${termsX.join(" + ")}
X = ${x.toFixed(2)}
    </pre>

    <strong>Dan untuk Y:</strong>
    <pre>
Y = (1-${tTarget})^3 * ${y0} 
  + 3*(1-${tTarget})^2 * ${tTarget} * ${y1} 
  + 3*(1-${tTarget}) * ${tTarget}^2 * ${y2} 
  + ${tTarget}^3 * ${y3}

Y = ${termsY.join(" + ")}
Y = ${y.toFixed(2)}
    </pre>

    <p><strong>Sehingga titik pada kurva Bezier di t = ${tTarget} adalah (${x.toFixed(2)}, ${y.toFixed(2)})</strong></p>
    `;
    
    document.getElementById("penjelasan").innerHTML = penjelasanHTML;
  }
    }

// pert 6

 window.initPewarnaanGraf = function(container) {
  function hapusBaris(btn) {
    btn.closest("tr").remove();
  }

  // Bind tombol hapus awal
  container.querySelectorAll("button[onclick]").forEach(btn => {
    btn.onclick = function () {
      hapusBaris(this);
    };
  });

  container.querySelector("#nodeForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const rows = container.querySelectorAll("#nodeTable tbody tr");
    const nodes = [], degrees = {}, colors = {};
    rows.forEach(row => {
      const name = row.children[0].querySelector("input").value.trim();
      const degree = parseInt(row.children[1].querySelector("input").value);
      const color = row.children[2].querySelector("input").value;
      if (name) {
        nodes.push(name);
        degrees[name] = degree;
        colors[name] = color;
      }
    });

    // Tampilkan tabel hasil
    let html = `<table class="tabel">
      <tr><th>Simpul</th>${nodes.map(n => `<td>${n}</td>`).join("")}</tr>
      <tr><th>Derajat</th>${nodes.map(n => `<td>${degrees[n]}</td>`).join("")}</tr>
      <tr><th>Warna</th>${nodes.map(n => `<td><div class="color-dot" style="background:${colors[n]}; width:20px; height:20px; border-radius:50%; margin:auto;"></div></td>`).join("")}</tr>
    </table>`;

    const nilaiG = new Set(Object.values(colors)).size;
    html += `<p><b>Nilai kromatik (G) = ${nilaiG}</b></p>`;

    const firstColor = colors[nodes[0]];
    const himpM = nodes.filter(n => colors[n] === firstColor);
    const himpN = nodes.filter(n => colors[n] !== firstColor);
    html += `<p>Himpunan bipartit:<br><b>m</b> = { ${himpM.join(", ")} }<br><b>n</b> = { ${himpN.join(", ")} }</p>`;

    container.querySelector("#result").innerHTML = html;

    // Gambar graf di canvas
    const ctx = container.querySelector("#canvas").getContext("2d");
    ctx.clearRect(0, 0, 700, 400);

    const posisi = {
      v1: { x: 200, y: 100 }, v2: { x: 400, y: 100 },
      v3: { x: 100, y: 300 }, v4: { x: 225, y: 300 },
      v5: { x: 350, y: 300 }, v6: { x: 475, y: 300 }
    };

    const edgeFix = [
      ["v1", "v3"], ["v1", "v4"], ["v1", "v5"], ["v1", "v6"],
      ["v2", "v3"], ["v2", "v4"], ["v2", "v5"], ["v2", "v6"]
    ];

    edgeFix.forEach(([from, to]) => {
      const p1 = posisi[from];
      const p2 = posisi[to];
      if (p1 && p2) {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = "#888";
        ctx.stroke();
      }
    });

    for (let simpul in posisi) {
      if (!colors[simpul]) continue;
      const { x, y } = posisi[simpul];
      ctx.beginPath();
      ctx.arc(x, y, 25, 0, Math.PI * 2);
      ctx.fillStyle = colors[simpul];
      ctx.fill();
      ctx.strokeStyle = "#000";
      ctx.stroke();

      ctx.fillStyle = "#fff";
      ctx.font = "bold 16px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(simpul, x, y);
    }
  });
}

//pert 7

     window.gambarAwal = function() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#ffcc99";
      ctx.fillRect(130, 140, 100, 80);
      ctx.beginPath();
      ctx.moveTo(130, 140);
      ctx.lineTo(180, 90);
      ctx.lineTo(230, 140);
      ctx.closePath();
      ctx.fillStyle = "#e06666";
      ctx.fill();
      ctx.stroke();
    }
window.gambarProyeksi = function () {
  const canvas = document.getElementById("kanvas7");
  const ctx = canvas.getContext("2d");
  const penjelasan7 = document.getElementById("penjelasan7");

  const jenis = document.getElementById("proyeksi").value;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#003366";
  ctx.lineWidth = 2;

      let judul = "", singkat = "", detail = "";
      if (jenis === "orthographic") {
        ctx.fillStyle = "#ffcc99";
        ctx.fillRect(130, 140, 100, 80);
        ctx.beginPath();
        ctx.moveTo(130, 140);
        ctx.lineTo(180, 90);
        ctx.lineTo(230, 140);
        ctx.closePath(); ctx.fillStyle = "#e06666"; ctx.fill(); ctx.stroke();
        judul = "Orthographic (Tegak Lurus)";
        singkat = "Dilihat lurus dari depan seperti denah bangunan.";
        detail = "Menampilkan satu sisi objek secara datar tanpa efek kedalaman. Tidak ada distorsi perspektif. Cocok untuk gambar teknik dan blueprint.";

      } else if (jenis === "isometric") {
        ctx.beginPath();
        ctx.moveTo(150, 170); ctx.lineTo(200, 170); ctx.lineTo(200, 210); ctx.lineTo(150, 210); ctx.closePath();
        ctx.moveTo(150, 170); ctx.lineTo(120, 150); ctx.lineTo(120, 190); ctx.lineTo(150, 210); ctx.stroke();
        ctx.moveTo(200, 170); ctx.lineTo(230, 150); ctx.lineTo(230, 190); ctx.lineTo(200, 210); ctx.stroke();
        ctx.moveTo(150, 170); ctx.lineTo(175, 140); ctx.lineTo(200, 170); ctx.stroke();
        ctx.moveTo(120, 150); ctx.lineTo(175, 140); ctx.lineTo(230, 150); ctx.stroke();
        judul = "Isometric (3 Sisi Sama)";
        singkat = "3 sisi rumah terlihat proporsional.";
        detail = "Menampilkan 3 sisi rumah sekaligus, sudut antar sumbu 120°, tanpa perspektif. Cocok untuk desain teknik dan game.";
        
      } else if (jenis === "dimetric") {
        ctx.beginPath();
        ctx.moveTo(150, 170); ctx.lineTo(210, 170); ctx.lineTo(210, 210); ctx.lineTo(150, 210); ctx.closePath();
        ctx.moveTo(150, 170); ctx.lineTo(120, 160); ctx.lineTo(120, 200); ctx.lineTo(150, 210); ctx.stroke();
        ctx.moveTo(210, 170); ctx.lineTo(240, 160); ctx.lineTo(240, 200); ctx.lineTo(210, 210); ctx.stroke();
        ctx.moveTo(150, 170); ctx.lineTo(180, 140); ctx.lineTo(210, 170); ctx.stroke();
        ctx.moveTo(120, 160); ctx.lineTo(180, 140); ctx.lineTo(240, 160); ctx.stroke();
        judul = "Dimetric (2 Sama, 1 Beda)";
        singkat = "Tampilan miring dengan dua sisi sama panjang.";
        detail = "Dua sumbu sama, satu lebih pendek. Menampilkan 3 sisi dengan kedalaman ringan. Cocok untuk ilustrasi teknik cepat.";

      } else if (jenis === "trimetric") {
        ctx.beginPath();
        ctx.moveTo(150, 170); ctx.lineTo(220, 165); ctx.lineTo(210, 210); ctx.lineTo(150, 210); ctx.closePath();
        ctx.moveTo(150, 170); ctx.lineTo(100, 160); ctx.lineTo(110, 200); ctx.lineTo(150, 210); ctx.stroke();
        ctx.moveTo(220, 165); ctx.lineTo(270, 160); ctx.lineTo(260, 200); ctx.lineTo(210, 210); ctx.stroke();
        ctx.moveTo(150, 170); ctx.lineTo(170, 130); ctx.lineTo(220, 165); ctx.stroke();
        ctx.moveTo(100, 160); ctx.lineTo(170, 130); ctx.lineTo(270, 160); ctx.stroke();
        judul = "Trimetric (Semua Sudut Beda)";
        singkat = "Semua sisi punya ukuran & sudut berbeda.";
        detail = "Proyeksi paling fleksibel dan realistis. Cocok untuk tampilan bebas atau visual teknik yang kompleks.";

      } else if (jenis === "oblique") {
        ctx.fillStyle = "#ffcc99";
        ctx.fillRect(130, 140, 100, 80);
        ctx.beginPath();
        ctx.moveTo(230, 140); ctx.lineTo(250, 120); ctx.lineTo(250, 200); ctx.lineTo(230, 220); ctx.closePath();
        ctx.fillStyle = "#ccddff"; ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(230, 140); ctx.lineTo(250, 120); ctx.lineTo(180, 90); ctx.lineTo(130, 140); ctx.closePath();
        ctx.fillStyle = "#d9534f"; ctx.fill(); ctx.stroke();
        judul = "Oblique (Depan Lurus, Samping Miring)";
        singkat = "Tampak depan lurus, sisi kanan dimiringkan.";
        detail = "Sisi depan tetap datar, samping dimiringkan (biasanya 45°). Cepat digambar, cocok untuk ilustrasi teknik manual.";

      } else if (jenis === "perspective") {
        ctx.beginPath();
        ctx.moveTo(130, 200); ctx.lineTo(230, 200); ctx.lineTo(180, 140); ctx.closePath(); ctx.stroke();
        ctx.moveTo(230, 200); ctx.lineTo(250, 180); ctx.lineTo(180, 140); ctx.stroke();
        judul = "Perspektif (Paling Realistis)";
        singkat = "Semakin jauh objek, semakin kecil tampaknya.";
        detail = "Menggunakan titik hilang. Efek realistis seperti pandangan mata manusia. Sering digunakan di arsitektur dan lukisan.";

      } else {
        gambarAwal();
        penjelasan7.innerHTML = `<div class="judul">Bentuk Awal:</div> Ini adalah rumah 3D sederhana dengan dinding dan atap segitiga.`;
        return;
      }
      penjelasan7.innerHTML = `
        <div class="judul">${judul}</div>
        <div class="subjudul">Penjelasan Singkat:</div>${singkat}
        <div class="subjudul">Penjelasan Lengkap:</div>${detail}
      `;
    }
    window.onload = gambarAwal;


//pert 8
  window.onload = function () {
  const canvas = document.getElementById("kanvas");
  const ctx = canvas.getContext("2d");

  // Gambar sumbu awal
  ctx.beginPath();
  ctx.moveTo(0, 200);
  ctx.lineTo(400, 200);
  ctx.moveTo(200, 0);
  ctx.lineTo(200, 400);
  ctx.strokeStyle = "#ccc";
  ctx.stroke();
};

window.gambar = function () {
  const canvas = document.getElementById("kanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Ambil input
  let ax = parseFloat(document.getElementById("ax").value);
  let ay = parseFloat(document.getElementById("ay").value);
  let bx = parseFloat(document.getElementById("bx").value);
  let by = parseFloat(document.getElementById("by").value);
  let cx = parseFloat(document.getElementById("cx").value);
  let cy = parseFloat(document.getElementById("cy").value);
  let angle = parseFloat(document.getElementById("angle").value);
  let rad = angle * Math.PI / 180;

  // Fungsi rotasi terhadap (0,0)
  function rotasi(x, y) {
    return {
      x: x * Math.cos(rad) - y * Math.sin(rad),
      y: x * Math.sin(rad) + y * Math.cos(rad)
    };
  }

  let A2 = rotasi(ax, ay);
  let B2 = rotasi(bx, by);
  let C2 = rotasi(cx, cy);

  // Fungsi gambar segitiga
  function gambarSegitiga(p1, p2, p3, warna) {
    ctx.beginPath();
    ctx.moveTo(p1.x * 20 + 200, 200 - p1.y * 20);
    ctx.lineTo(p2.x * 20 + 200, 200 - p2.y * 20);
    ctx.lineTo(p3.x * 20 + 200, 200 - p3.y * 20);
    ctx.closePath();
    ctx.strokeStyle = warna;
    ctx.stroke();
  }

  // Gambar sumbu koordinat
  ctx.beginPath();
  ctx.moveTo(0, 200);
  ctx.lineTo(400, 200);
  ctx.moveTo(200, 0);
  ctx.lineTo(200, 400);
  ctx.strokeStyle = "#ccc";
  ctx.stroke();

  // Gambar segitiga
  gambarSegitiga({x: ax, y: ay}, {x: bx, y: by}, {x: cx, y: cy}, "blue");
  gambarSegitiga(A2, B2, C2, "red");

  // Tampilkan penjelasan baru setelah tombol diklik
  const penjelasan = document.getElementById("penjelasan");
  penjelasan.style.display = "block";
  penjelasan.innerHTML = `
  <pre>
  <h3>Penjelasan Perhitungan Rotasi terhadap (0,0):</h3>
Rumus:
x' = x * cos(θ) - y * sin(θ)
y' = x * sin(θ) + y * cos(θ)

A (${ax}, ${ay})
x' = ${ax} * cos(${angle}) - ${ay} * sin(${angle}) = ${A2.x.toFixed(2)}
y' = ${ax} * sin(${angle}) + ${ay} * cos(${angle}) = ${A2.y.toFixed(2)}
A' = (${A2.x.toFixed(2)}, ${A2.y.toFixed(2)})

B (${bx}, ${by})
x' = ${bx} * cos(${angle}) - ${by} * sin(${angle}) = ${B2.x.toFixed(2)}
y' = ${bx} * sin(${angle}) + ${by} * cos(${angle}) = ${B2.y.toFixed(2)}
B' = (${B2.x.toFixed(2)}, ${B2.y.toFixed(2)})

C (${cx}, ${cy})
x' = ${cx} * cos(${angle}) - ${cy} * sin(${angle}) = ${C2.x.toFixed(2)}
y' = ${cx} * sin(${angle}) + ${cy} * cos(${angle}) = ${C2.y.toFixed(2)}
C' = (${C2.x.toFixed(2)}, ${C2.y.toFixed(2)})
    </pre>
  `;
}


//pert 9
 window.drawDilatasi9 = function () {
    const canvas = document.getElementById("kanvas9");
    if (!canvas) return console.error("Canvas tidak ditemukan!");

    const ctx = canvas.getContext("2d");

    const segitigaList = [
      {
        centerX: 120,
        original: [ {x:150, y:90}, {x:130, y:130}, {x:170, y:130} ],
        transform: p => ({ x: p.x, y: 2*130 - p.y }),
        warna: "green"
      },
      {
        centerX: 350,
        original: [ {x:310, y:90}, {x:290, y:130}, {x:330, y:130} ],
        transform: p => ({ x: 2*350 - p.x, y: p.y }),
        warna: "blue"
      },
      {
        centerX: 580,
        original: [ {x:530, y:170}, {x:510, y:130}, {x:550, y:130} ],
        transform: p => ({ x: 2*580 - p.x, y: 2*130 - p.y }),
        warna: "red"
      }
    ];

     window.drawAxis = function(x) {
      ctx.strokeStyle = "#444";
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.moveTo(0, 130);
      ctx.lineTo(canvas.width, 130);
      ctx.stroke();
    }

     window.drawSegitiga = function(titik, warna, dashed = false) {
      ctx.beginPath();
      ctx.moveTo(titik[0].x, titik[0].y);
      ctx.lineTo(titik[1].x, titik[1].y);
      ctx.lineTo(titik[2].x, titik[2].y);
      ctx.closePath();
      ctx.setLineDash(dashed ? [4, 4] : []);
      ctx.strokeStyle = "#000";
      ctx.fillStyle = dashed ? "transparent" : warna;
      ctx.stroke();
      if (!dashed) ctx.fill();
      ctx.setLineDash([]);
    }

     window.drawLabel = function(text, x, y, color = "black") {
      ctx.fillStyle = color;
      ctx.font = "13px sans-serif";
      ctx.fillText(text, x + 5, y - 5);
    }

     window.draw = function() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const seg of segitigaList) {
        drawAxis(seg.centerX);
        drawSegitiga(seg.original, seg.warna, true);
        drawLabel("1", seg.original[0].x, seg.original[0].y);
        drawLabel("2", seg.original[1].x, seg.original[1].y);
        drawLabel("3", seg.original[2].x, seg.original[2].y);
        const hasil = seg.original.map(p => seg.transform(p));
        drawSegitiga(hasil, seg.warna, false);
        drawLabel("1′", hasil[0].x, hasil[0].y, seg.warna);
        drawLabel("2′", hasil[1].x, hasil[1].y, seg.warna);
        drawLabel("3′", hasil[2].x, hasil[2].y, seg.warna);
      }
    }

    draw();
  }


  //pert 10

window.drawViewing = function () {
  const canvas = document.getElementById("viewingCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const windowW = +document.getElementById("viewWindowW").value;
  const windowH = +document.getElementById("viewWindowH").value;
  const viewW = +document.getElementById("viewViewportW").value;
  const viewH = +document.getElementById("viewViewportH").value;

  ctx.strokeStyle = "black";
  ctx.strokeRect(20, 20, windowW, windowH); // Window
  ctx.strokeStyle = "red";
  ctx.strokeRect(360, 20, viewW, viewH); // Viewport

  const scaleX = viewW / windowW;
  const scaleY = viewH / windowH;

  document.getElementById("viewingText").innerHTML = `
  <div style="background:#e8f5e9; padding:12px 16px; border-left:5px solid #90caf9; border-radius:6px;">
    <b>1. Struktur Viewing: Window dan Viewport</b><br><br>
    Dalam grafika komputer, kita menggambar objek di koordinat dunia (world coordinate). Tapi agar bisa tampil ke layar, kita butuh 2 hal:
    <ul>
      <li><b>Window</b>: bagian dari koordinat dunia yang ingin kita tampilkan (area penting).</li>
      <li><b>Viewport</b>: area di layar (device coordinate) tempat window akan ditampilkan.</li>
    </ul>
    Window bisa besar, viewport bisa kecil (atau sebaliknya). Jadi objek dalam window harus <b>disesuaikan ukurannya</b> (pakai skala) dan <b>dipindahkan posisinya</b> (pakai translasi) agar pas di viewport.
  </div>
  <div style="background:#e8f5e9; padding:12px 16px; border-left:5px solid #90caf9; border-radius:6px; margin-top:10px;">
    <b>2. Transformasi Window ke Viewport</b><br><br>
    Untuk menampilkan objek dari window ke viewport, digunakan transformasi berikut:
    <pre >
Xv = (Xw - 20) × (${scaleX.toFixed(2)}) + 360
Yv = (Yw - 20) × (${scaleY.toFixed(2)}) + 20
    </pre>
    <b>Keterangan:</b><br>
    - Window kiri atas: (20, 20)<br>
    - Viewport kiri atas: (360, 20)<br>
    - Skala X: ${viewW}/${windowW} = ${scaleX.toFixed(2)}<br>
    - Skala Y: ${viewH}/${windowH} = ${scaleY.toFixed(2)}<br><br>
    Transformasi ini akan menyesuaikan ukuran & posisi objek agar pas dari window ke viewport.
  </div>`;
};

window.drawClippingLine = function () {
  const ctx = document.getElementById("clipCanvas").getContext("2d");
  ctx.clearRect(0, 0, 400, 300);
  ctx.strokeStyle = "black";
  ctx.strokeRect(100, 50, 200, 150);

  const garis = [
    { x1: 120, y1: 70, x2: 180, y2: 120, color: "green" },
    { x1: 300, y1: 10, x2: 350, y2: 30, color: "gray" },
    { x1: 50,  y1: 30, x2: 350, y2: 250, color: "red" },
    { x1: 150, y1: 180, x2: 310, y2: 180, color: "orange" },
    { x1: 90,  y1: 40, x2: 200, y2: 180, color: "blue" }
  ];

  for (let g of garis) {
    ctx.beginPath();
    ctx.moveTo(g.x1, g.y1);
    ctx.lineTo(g.x2, g.y2);
    ctx.strokeStyle = g.color;
    ctx.stroke();
  }


};

window.drawCustomLine = function () {
  drawClippingLine(); // gambar ulang dasar
  const ctx = document.getElementById("clipCanvas").getContext("2d");
  const x1 = +document.getElementById("clipX1").value;
  const y1 = +document.getElementById("clipY1").value;
  const x2 = +document.getElementById("clipX2").value;
  const y2 = +document.getElementById("clipY2").value;

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = "red";
  ctx.stroke();

  document.getElementById("clipText").innerHTML += `<b>Garis Custom:</b> (${x1}, ${y1}) → (${x2}, ${y2})`;
};

window.showBeforePolygon = function () {
  const canvas = document.getElementById("polyCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "black";
  ctx.strokeRect(100, 50, 200, 150);

  ctx.fillStyle = "rgba(255, 165, 0, 0.5)";
  ctx.beginPath();
  ctx.moveTo(80, 80);
  ctx.lineTo(180, 40);
  ctx.lineTo(280, 80);
  ctx.lineTo(320, 180);
  ctx.lineTo(220, 220);
  ctx.lineTo(120, 160);
  ctx.closePath();
  ctx.fill();

  document.getElementById("polyText").innerHTML = `
  <div style="background:#e8f5e9; padding:12px 16px; border-left:5px solid #66bb6a; border-radius:6px;">
    <b>4. Polygon Clipping – Sebelum</b><br><br>
    Polygon ini digambar utuh tanpa dipotong. Window ditandai dengan kotak hitam.<br>
    Saat polygon berada di luar atau hanya sebagian masuk ke dalam window, maka bagian yang di luar perlu dihilangkan menggunakan <b>algoritma Sutherland-Hodgman</b>.<br><br>
    Tombol "Setelah Clip" akan menampilkan hasil setelah proses pemotongan dilakukan.
  </div>`;
};

window.showAfterPolygon = function () {
  const canvas = document.getElementById("polyCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "black";
  ctx.strokeRect(100, 50, 200, 150);

  ctx.fillStyle = "rgba(255, 100, 0, 0.5)";
  ctx.beginPath();
  ctx.moveTo(100, 80);
  ctx.lineTo(180, 50);
  ctx.lineTo(280, 80);
  ctx.lineTo(280, 180);
  ctx.lineTo(200, 190);
  ctx.lineTo(120, 160);
  ctx.closePath();
  ctx.fill();

  document.getElementById("polyText").innerHTML = `
  <div style="background:#e8f5e9; padding:12px 16px; border-left:5px solid #43a047; border-radius:6px;">
    <b>4. Polygon Clipping – Setelah</b><br><br>
    Polygon telah dipotong mengikuti batas window menggunakan algoritma <b>Sutherland-Hodgman</b>. Hanya bagian yang berada di dalam window yang ditampilkan.<br>
    Algoritma ini bekerja dengan menguji sisi polygon satu per satu terhadap batas window, dan menyusun ulang titik-titik baru hasil potongan.
  </div>`;
};

window.drawCurveClipping = function () {
  const canvas = document.getElementById("curveCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const x = +document.getElementById("circleX").value;
  const y = +document.getElementById("circleY").value;
  const r = +document.getElementById("radius").value;

  ctx.strokeStyle = "black";
  ctx.strokeRect(100, 50, 200, 150);

  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "blue";
  ctx.stroke();

  ctx.beginPath();
  ctx.rect(100, 50, 200, 150);
  ctx.clip();

  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0,0,255,0.3)";
  ctx.fill();


  document.getElementById("curveText").innerHTML = `
  <div style="background:#e3f2fd; padding:12px 16px; border-left:5px solid #42a5f5; border-radius:6px;">
    <b>5. Curve Clipping – Lingkaran</b><br><br>
    Curve clipping dilakukan terhadap objek lengkung, seperti lingkaran.<br><br>
    - Jika seluruh lingkaran <b>di dalam window</b> → tampilkan penuh.<br>
    - Jika seluruhnya <b>di luar</b> → dibuang.<br>
    - Jika <b>sebagian masuk</b> → gunakan <code>clip()</code> untuk menampilkan hanya bagian yang di dalam.<br><br>
    Proses ini mirip seperti masking. Hanya area lingkaran yang berada di dalam window yang akan terlihat.
  </div>`;
};

window.onload = function () {
  drawViewing();
  drawClippingLine();
  showBeforePolygon();
  drawCurveClipping();

  document.getElementById("viewWindowW").addEventListener("change", drawViewing);
  document.getElementById("viewWindowH").addEventListener("change", drawViewing);
  document.getElementById("viewViewportW").addEventListener("change", drawViewing);
  document.getElementById("viewViewportH").addEventListener("change", drawViewing);

  document.getElementById("circleX").addEventListener("input", drawCurveClipping);
  document.getElementById("circleY").addEventListener("input", drawCurveClipping);
  document.getElementById("radius").addEventListener("input", drawCurveClipping);
};


//pert 12

window.initPert12 = function () {
  const canvas = document.getElementById("fovCanvas");
  const ctx = canvas.getContext("2d");
const camX = 100, camY = 200;
  const leftAngle = -0.4, rightAngle = 0.4, fovLength = 300;

  const toX = angle => camX + Math.cos(angle) * fovLength;
  const toY = angle => camY + Math.sin(angle) * fovLength;

  function draw() {
    const xDalam = Number(document.getElementById("xDalam").value);
    const yDalam = Number(document.getElementById("yDalam").value);
    const xLuar = Number(document.getElementById("xLuar").value);
    const yLuar = Number(document.getElementById("yLuar").value);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Kamera
    ctx.beginPath();
    ctx.arc(camX, camY, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#333";
    ctx.fill();

    // FOV garis
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(camX, camY);
    ctx.lineTo(toX(leftAngle), toY(leftAngle));
    ctx.moveTo(camX, camY);
    ctx.lineTo(toX(rightAngle), toY(rightAngle));
    ctx.strokeStyle = "#666";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);

    // Objek
    drawObject(xDalam, yDalam, "Objek di dalam\nFOV", "#4CAF50");
    drawObject(xLuar, yLuar, "Objek di luar\nFOV", "#f44336");
  }

  function drawObject(x, y, label, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, 15, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#222";
    ctx.font = "13px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    const lines = label.split("\n");
    lines.forEach((line, i) => {
      ctx.fillText(line, x, y - 40 + i * 15);
    });

    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - 25, y);
    ctx.lineTo(x - 5, y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - 10, y - 5);
    ctx.lineTo(x - 5, y);
    ctx.lineTo(x - 10, y + 5);
    ctx.fillStyle = color;
    ctx.fill();
  }

  document.getElementById("btnGambarUlang").addEventListener("click", draw);
  draw();
};


//pert 13
window.initPert13 = function () {

      const canvas = document.getElementById("kanvas13");
      const gl = canvas.getContext("webgl");
      if (!gl) return alert("WebGL tidak didukung!");

      const vertices = new Float32Array([
        0.0,  0.5,
       -0.5, -0.5,
        0.5, -0.5
      ]);

      let colors = new Float32Array([
        1.0, 0.0, 0.0,
        0.0, 1.0, 0.0,
        0.0, 0.0, 1.0
      ]);

      const vertexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

      const colorBuffer = gl.createBuffer();
      function updateWarnaBaru() {
        gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, colors, gl.STATIC_DRAW);
      }

      const vertexShaderSource = `
        attribute vec2 aPos;
        attribute vec3 aColor;
        uniform float angle;
        varying vec3 vColor;
        void main() {
          float cosA = cos(angle);
          float sinA = sin(angle);
          vec2 rotated = vec2(
            aPos.x * cosA - aPos.y * sinA,
            aPos.x * sinA + aPos.y * cosA
          );
          gl_Position = vec4(rotated, 0.0, 1.0);
          vColor = aColor;
        }
      `;

      const fragmentShaderSource = `
        precision mediump float;
        varying vec3 vColor;
        void main() {
          gl_FragColor = vec4(vColor, 1.0);
        }
      `;

      function compileShader(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          console.error("Shader Error:", gl.getShaderInfoLog(shader));
        }
        return shader;
      }

      const vertexShader = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
      const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
      const program = gl.createProgram();
      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      gl.useProgram(program);

      const posLoc = gl.getAttribLocation(program, "aPos");
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.enableVertexAttribArray(posLoc);

      const colorLoc = gl.getAttribLocation(program, "aColor");
      updateWarnaBaru();
      gl.vertexAttribPointer(colorLoc, 3, gl.FLOAT, false, 0, 0);
      gl.enableVertexAttribArray(colorLoc);

      const angleLoc = gl.getUniformLocation(program, "angle");
      let angle = 0;

       window.rgbToHex = function(r, g, b) {
        return "#" + [r, g, b].map(x =>
          Math.round(x * 255).toString(16).padStart(2, "0")
        ).join("");
      }

       window.rgbToName = function(r, g, b) {
        if (r > 0.8 && g < 0.3 && b < 0.3) return "Merah";
        if (r < 0.3 && g > 0.8 && b < 0.3) return "Hijau";
        if (r < 0.3 && g < 0.3 && b > 0.8) return "Biru";
        if (r > 0.8 && g > 0.8 && b < 0.3) return "Kuning";
        if (r > 0.8 && g < 0.3 && b > 0.8) return "Ungu";
        if (r < 0.3 && g > 0.8 && b > 0.8) return "Cyan";
        if (r > 0.8 && g > 0.8 && b > 0.8) return "Putih";
        if (r < 0.2 && g < 0.2 && b < 0.2) return "Hitam";
        return "Campuran";
      }

       window.tampilkanNamaWarna = function() {
        const warna = [
          [colors[0], colors[1], colors[2]],
          [colors[3], colors[4], colors[5]],
          [colors[6], colors[7], colors[8]]
        ];

        for (let i = 0; i < 3; i++) {
          const hex = rgbToHex(...warna[i]);
          const nama = rgbToName(...warna[i]);
          document.getElementById(`t${i+1}`).innerText =
            `Titik ${i === 0 ? 'Atas' : i === 1 ? 'Kiri' : 'Kanan'}: ${nama}`;
          document.getElementById(`dot${i+1}`).style.backgroundColor = hex;
        }
      }

window.gantiWarna = function () {
        colors = new Float32Array([
          Math.random(), Math.random(), Math.random(),
          Math.random(), Math.random(), Math.random(),
          Math.random(), Math.random(), Math.random()
        ]);
        updateWarnaBaru();
        gl.vertexAttribPointer(colorLoc, 3, gl.FLOAT, false, 0, 0);
        tampilkanNamaWarna();
      }

       window.drawScene = function() {
        gl.clearColor(1, 1, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        angle += 0.01;
        gl.uniform1f(angleLoc, angle);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        requestAnimationFrame(drawScene);
      }

      tampilkanNamaWarna();
      drawScene();
    }


    
//pert 14
window.animasiOrang = function () {
    const canvas = document.getElementById('kanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let xOrang = -50;
    let yOrang = 150;
    let arah = 1;
    let warnaAlpha = 1;
    let alphaNaik = true;

    function drawText() {
      const r = Math.floor(Math.random() * 255);
      const g = Math.floor(Math.random() * 255);
      const b = Math.floor(Math.random() * 255);
      ctx.fillStyle = `rgba(${r},${g},${b},${warnaAlpha.toFixed(2)})`;
      ctx.font = 'bold 30px Comic Sans MS';
      ctx.fillText('grafikkkkkkkk', 20 + Math.random() * 10, 50 + Math.random() * 10);
    }

    function drawOrang(x, y, langkah) {
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 3;

      // kepala
      ctx.beginPath();
      ctx.arc(x + 10, y - 30, 10, 0, Math.PI * 2);
      ctx.stroke();

      // badan
      ctx.beginPath();
      ctx.moveTo(x + 10, y - 20);
      ctx.lineTo(x + 10, y + 20);
      ctx.stroke();

      // kaki kiri & kanan
      ctx.beginPath();
      ctx.moveTo(x + 10, y + 20);
      ctx.lineTo(x, y + 60);
      ctx.moveTo(x + 10, y + 20);
      ctx.lineTo(x + 20, y + 60);
      ctx.stroke();

      // ayunan tangan
      ctx.beginPath();
      if (langkah === 1) {
        ctx.moveTo(x + 10, y - 10);
        ctx.lineTo(x - 10, y + 10);
      } else {
        ctx.moveTo(x + 10, y - 10);
        ctx.lineTo(x + 30, y + 10);
      }
      ctx.stroke();
    }

    function update() {
      // bersihkan seluruh canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // geser posisi orang
      xOrang += 5;
      if (xOrang > canvas.width + 50) xOrang = -50;

      // ubah alpha tulisan
      warnaAlpha += alphaNaik ? 0.02 : -0.02;
      if (warnaAlpha >= 1) alphaNaik = false;
      if (warnaAlpha <= 0.3) alphaNaik = true;

      // gambar teks acak
      drawText();
      // gambar figur orang berjalan
      drawOrang(xOrang, yOrang, arah);
      // toggle ayunan tangan tiap frame
      arah = (arah === 1) ? 2 : 1;

      requestAnimationFrame(update);
    }

    update();
  };

  
  //tugas dashboard
  const produkData = {};
  let lineChartInstance, pieChartInstance;

  window.tambahProduk = function () {
    const nama = document.getElementById("nama").value.trim();
    const jumlah = parseInt(document.getElementById("jumlah").value);

    if (!nama || isNaN(jumlah) || jumlah <= 0) return;

    produkData[nama] = (produkData[nama] || 0) + jumlah;

    document.getElementById("nama").value = "";
    document.getElementById("jumlah").value = "";

    tampilkanDaftar();
    tampilkanChart();
    tampilkanPenjelasan();
  }

  window.tampilkanDaftar = function () {
    const daftar = document.getElementById("daftar");
    daftar.innerHTML = "";
    let ttl = 0;

    for (const [produk, qty] of Object.entries(produkData)) {
      const li = document.createElement("li");
      li.style.position = "relative";

      li.innerHTML = `
        <div style="position:absolute; left:10px; top:8px;">
          <div style="cursor:pointer; font-size:18px;" onclick="toggleMenu(this)">⋮</div>
          <div class="dropdown-menu" style="display:none; background:#ecf0f1; position:absolute; top:20px; left:0; border-radius:5px; box-shadow:0 2px 6px rgba(0,0,0,0.1); z-index:10;">
            <div onclick="editProduk('${produk}')" style="padding:5px 10px; cursor:pointer;">Edit</div>
            <div onclick="hapusProduk('${produk}')" style="padding:5px 10px; cursor:pointer;">Hapus</div>
          </div>
        </div>
        <div style="margin-left:40px;">${produk} - ${qty} unit</div>
      `;
      daftar.appendChild(li);
      ttl += qty;
    }

    document.getElementById("ttl").textContent = `🧾 Total produk dibeli: ${ttl} unit`;
  }

  window.tampilkanChart = function () {
    const labels = Object.keys(produkData);
    const data = Object.values(produkData);

    if (labels.length === 0) {
      if (lineChartInstance) lineChartInstance.destroy();
      if (pieChartInstance) pieChartInstance.destroy();
      return;
    }

    if (lineChartInstance) lineChartInstance.destroy();
    if (pieChartInstance) pieChartInstance.destroy();

    const lineCtx = document.getElementById("lineChart").getContext("2d");
    const pieCtx = document.getElementById("pieChart").getContext("2d");

    lineChartInstance = new Chart(lineCtx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Jumlah Produk',
          data,
          borderColor: '#3498db',
          backgroundColor: '#3498db',
          fill: false,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: true } },
        scales: { y: { beginAtZero: true } }
      }
    });

    pieChartInstance = new Chart(pieCtx, {
      type: 'pie',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: [
            '#e74c3c', '#2ecc71', '#f1c40f',
            '#9b59b6', '#1abc9c', '#e67e22'
          ]
        }]
      },
      options: {
        plugins: {
          datalabels: {
            color: '#fff',
            font: { weight: 'bold' },
            formatter: (value, context) => {
              const ttl = context.chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
              return ((value / ttl) * 100).toFixed(1) + "%";
            }
          }
        }
      },
      plugins: [ChartDataLabels]
    });
  }

  window.tampilkanPenjelasan = function () {
    const pnjlsn = document.getElementById("pnjlsn");
    const entries = Object.entries(produkData);
    const ttl = entries.reduce((sum, [_, jumlah]) => sum + jumlah, 0);

    if (entries.length === 0) {
      pnjlsn.innerHTML = '';
      return;
    }

    let ulList = '<ul>';
    for (const [nama, jumlah] of entries) {
      const persen = ((jumlah / ttl) * 100).toFixed(1);
      ulList += `<li>${nama}: (${jumlah} / ${ttl}) × 100% = <strong>${persen}%</strong></li>`;
    }
    ulList += '</ul>';

    pnjlsn.innerHTML = `
      <h3>📊 Penjelasan Otomatis</h3>
      <p><strong>Total produk dibeli:</strong> ${ttl} unit</p>
      <p><strong>Persentase kontribusi tiap produk:</strong></p>
      ${ulList}
      <p>Diagram lingkaran menunjukkan kontribusi tiap produk dalam bentuk irisan. Semakin besar persentasenya, semakin besar irisannya.</p>
    `;
  }

  window.editProduk = function (nama) {
    const jumlahBaru = prompt(`Edit jumlah untuk "${nama}"`, produkData[nama]);
    const namaBaru = prompt(`Edit nama produk`, nama);

    if (!namaBaru || isNaN(jumlahBaru) || jumlahBaru <= 0) return;

    delete produkData[nama];
    produkData[namaBaru.trim()] = parseInt(jumlahBaru);
    tampilkanDaftar();
    tampilkanChart();
    tampilkanPenjelasan();
  }

  window.hapusProduk = function (nama) {
    if (confirm(`Hapus produk "${nama}"?`)) {
      delete produkData[nama];
      tampilkanDaftar();
      tampilkanChart();
      tampilkanPenjelasan();
    }
  }

  window.toggleMenu = function (el) {
    const menu = el.nextElementSibling;
    const allMenus = document.querySelectorAll(".dropdown-menu");
    allMenus.forEach(m => {
      if (m !== menu) m.style.display = "none";
    });
    menu.style.display = menu.style.display === "block" ? "none" : "block";
  }

  // Tutup menu dropdown saat klik di luar
  window.addEventListener("click", function (e) {
    document.querySelectorAll(".dropdown-menu").forEach(menu => {
      if (!menu.parentNode.contains(e.target)) {
        menu.style.display = "none";
      }
    });
  });


    // Content per Pertemuan (sample content)
  const pertemuanContent = {
    "Pertemuan 1": `
  <div style="font-family: 'Segoe UI', sans-serif;  line-height: 1.5;">
  <h1 style="color:#2c3e50;">📘 Pertemuan 1: Pengenalan Grafika Komputer</h1>

  <h3 style="color:#2980b9;">A. Tujuan Pembelajaran</h3><p>Setelah mengikuti materi ini, mahasiswa diharapkan mampu memahami dasar-dasar grafika komputer, termasuk sejarah, aplikasi, teknologi output, serta istilah penting seperti pixel.</p>

  <h2>1. Pengantar Kompuer Grafik </h2>
  <h3 style="color:#2980b9;">A. Pengertian Grafika Komputer</h3>
  <p>Grafika komputer adalah ilmu dan seni yang berkaitan dengan pembuatan, manipulasi, dan representasi gambar menggunakan komputer. Grafika komputer mencakup komunikasi visual dari komputer ke pengguna melalui tampilan digital.
  
  Komputer grafis adalah cabang ilmu komputer yang mempelajari pembuatan, penyuntingan, dan manipulasi gambar serta visualisasi grafis menggunakan komputer. Bidang ini melibatkan berbagai aspek seperti pemodelan 3D, animasi, pengolahan citra, grafika interaktif, dan desain grafis</p>

  <h4>Definisi dan ruang lingkup komputer grafis:</h4>
  <li>Ilmu dan seni komunikasi visual melalui tampilan komputer dan interaksi manusia-komputer.</li>
  <li>Melibatkan disiplin fisika (model cahaya dan simulasi animasi), matematika (deskripsi bentuk), persepsi manusia (alokasi sumber daya), teknik, desain grafis, dan seni.</li>
  <li>Proses dasar meliputi pemodelan objek, simulasi pencahayaan, rendering untuk menghasilkan gambar, dan animasi.</li>

  <h3 style="color:#2980b9;">B. Sejarah Grafika Komputer</h3>
  <div style="background:#ecf0f1; padding: 15px; border-radius: 8px;">
    <ul>
      <li><strong>1950–1960:</strong> Tampilan grafis komputer Vectorscope pada omputerdi MIT.dan perangkat input seperti pena cahaya serta penggunaan komputer IBM 704 untuk grafis warna.</li>
      <li><strong>1960–1970:</strong> Munculnya sistem komunikasi grafis manusia-mesin, komputer grafis komersial pertama (IBM 2250), serta perkembangan game dan animasi komputer awal., munculnya pena cahaya dan sistem interaktif.</li>
      <li><strong>1970–1980:</strong> Inovasi algoritma grafis seperti Z-buffer dan animasi Tween, serta pembuatan film 3D pertama dan penggunaan komputer digital dalam grafis komputer.</li>
      <li><strong>1980–1990:</strong> Penyebaran luas animasi 3D di film, peluncuran AutoCAD 1.0, kemajuan pencitraan medis dengan teknologi voxel, dan standar grafis VGA diperkenalkan.</li>
    </ul>
  </div>

  <h2>2. Gambaran Umum Mata Kuliah Komputer Grafik</h2>
  <div class="table-container">
    <table class="grafik-table">
      <thead>
        <tr>
          <td class="bg-pink">Input atau Output</td>
          <td class="bg-blue">Citra</td>
          <td class="bg-yellow">Deskripsi</td>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="bg-pink">Gambar</td>
          <td class="bg-blue">Pengolah Citra</td>
          <td class="bg-yellow">Visi Komputer</td>
        </tr>
        <tr>
          <td class="bg-pink">Deskripsi</td>
          <td class="bg-blue">Grafika Komputer</td>
          <td class="bg-yellow">AI</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3 style="color:#2980b9;">A. Peranan Dan Pengunaan Komputer Grafik</h3>
  <p>Grafika komputer telah menunjukkan kemajuan yang pesat dalam pengembangan berbagai aplikasi untuk menghasilkan gambar. Walaupun pada awalnya aplikasi dalam engineering dan sains memerlukan peralatan yang sangat mahal, perkembangan teknologi komputer memberikan kemudahan penggunaan komputer sebagai alat bantu aplikasi grafik komputer interaktif. Pada saat ini grafika komputer digunakan secara rutin dibidang ilmu pengetahuan, industri, kedokteran, bisnis, teknik, pemerintahan, seni, hiburan pendidikan, periklanan, dan lain sebagainya. persingkat</p>

  <h3 style="color:#2980b9;">B. Aplikasi Grafika Komputer</h3>
  <ul style="columns: 2; padding-left: 20px;">
  <li>🎨Computer Art</li>
  <li>📐Computer-Aided Drawing</li>
  <li>📊Presentation Graphics</li>
  <li>🎮Entertainment</li>
  <li>🎓Education</li>
  <li>🧪Training</li>
  <li>📈Visualisation</li>
  <li>🧬Image Processing</li>
  <li>⚙️Machine Drawing</li>
  <li>🖥️Graphical User Interface</li>
  </ul>

  <h3 style="color:#2980b9;">C. Perkakas Grafik Komputer</h3>
  <ul style="columns: 2; padding-left: 20px;">
    <li>Sistem operasi  Perangkat  lunak  yang   menunjang antara  lain  yaitu Windows 7 atau 8,WindowsXP, Vista</li>
    <li>Aplikasi  Perangkat lunak pembuatan gambar dan  edit  gambar yang menunjang  antara lain   yaitu Adobe Illustrator, Photoshop  dan sebagainya</li>
    <li>Animasi dan pembelajaran grafika Perangkat lunak,  yang menunjang antara lain yaituFlipaClip ,3DStudioMax</li>
    <li>Perangkat lunak visualisasi, yang menunjang  antara lain yaitu Matlab dan Maple</li>
    <li>Perangkat lunak untukvirtualreality yang menunjang antara lain yaitu augmentedreality dan sebagainya</li>
    <li>Perangkat Lunak pemrograman yang  menunjang antara lain  yaitu android studio.</li>
    </ul>
    <p>Dalamkomputer grafik beberapaistilah penting  yang diketahui adalah antara lain vector  graphics dan  pixel, LED, LCD, CRT, VGA, CGA, EGA, SVGA, XGA, JPG, PCX, GIF, Bitmap, Plasma, BMP, Resolition, Animation, Modeling,wireframe, Rendering</p>

  <h3 style="color:#2980b9;">D. Teknologi Output</h3>
  <p>Pada dasarnya perangkat keras dan  perangkat lunak telah  tersedia untuk kelengkapan berbagai aplikasi  grafik. Kemampuan untuk menyajikan bentuk  2D dan  3D merupakan hal yang  sudah biasa dalam  aplikasi grafik pada dasarnya. Dengan Personal Computer (PC),  dapat digunakan  untuk berbagai macam alat input interaktif.</p>

    <p style="color: #708090;"><strong>1) Teknologi Display</strong></p>

    <p> Teknologi display telah berkembang dari sistem elektromekanis awal yang menggunakan kumparan solenoid untuk menggerakkan flag tampilan teks, menuju perangkat elektronik canggih yang mampu menampilkan grafik warna 3D bergerak penuh. Perangkat awal seperti Cathode Ray Tube (CRT) digunakan selama beberapa dekade sebelum digantikan oleh teknologi layar datar seperti plasma, LCD, dan perangkat solid-state seperti TFT, LED, dan OLED. Kemajuan mikroelektronika, termasuk MOSFET, IC, dan mikroprosesor, memungkinkan penggabungan banyak piksel dalam satu perangkat tampilan, sehingga mendukung grafis layar dan video dengan kualitas tinggi</p>

    <p style="color: #708090;"><strong>2) Random-scan Display</strong></p>
    
    <p> Random-Scan Display atau tampilan vektor bekerja dengan mengarahkan berkas elektron hanya ke bagian layar tempat gambar dibuat, menggambar satu garis pada satu waktu secara berurutan sesuai perintah dalam file tampilan refresh yang menyimpan garis-garis gambar. Kecepatan refresh tergantung pada jumlah garis yang digambar, biasanya dibatasi hingga sekitar 60 frame per detik untuk menghindari kerusakan fosfor akibat penyegaran terlalu cepat. Sistem ini dapat menangani hingga sekitar 100.000 garis pendek per siklus penyegaran, dan setelah semua perintah gambar diproses, siklus dimulai ulang dari garis pertama. Penplotter adalah contoh perangkat tampilan pemindaian acak.</p>

    <p style="color: #708090;"><strong>3) MonitorColorCRT</strong></p>
    
    <p> Metode ini menggunakan layar CRT yang dilapisi dua lapisan fosfor, merah dan hijau. Warna yang ditampilkan tergantung pada seberapa jauh berkas elektron menembus lapisan fosfor tersebut; semakin dalam penetrasi elektron, warna yang muncul berubah sesuai lapisan fosfor yang terkena. Dengan cara ini, kombinasi warna dapat dihasilkan dari dua lapisan fosfor yang berbeda pada layar CRT.</p>

    <p style="color: #708090;"><strong>3) Beam Penetration Method</strong></p>
    
    <p> Metode Beam Penetration pada monitor CRT menggunakan dua lapisan fosfor merah dan hijau. Warna yang muncul tergantung kecepatan elektron: lambat menghasilkan merah, cepat menembus lapisan hijau, dan kecepatan menengah menghasilkan oranye atau kuning. Metode ini hanya menghasilkan empat warna dan biasanya dipakai pada sistem pemindaian acak.</p>
    <p style="color: #708090;"><strong>3) Beam Penetration Method</strong></p>
    
    <p>Shadow Mask Method digunakan dalam Raster-Scan System karena menghasilkan rentang warna yang jauh lebih luas daripada metode penetrasi sinar. Ini digunakan diseba gian besar perangkat TV dan  monitor berwarna. Shadow-Mask Method memiliki 3 titik warna fosfor disetiapposisipiksel.
    <ul>(1) Satu titik fosfor memancarkan: lampu merah</ul>
    <ul>(2) Cahayalain: lampu hijau</ul>
    <ul>(3) Ketiga memancarkan: cahaya biru</ul>

    CRT jenis ini memiliki 3 elektron, satu untuk setiap titik warna dan Shadow-Mask Method tepat di belakang layar berlapis fosfor. 
    </p>

    <h2>3. Pengertian Pixel</h2>
    <p>Pixel adalah unit terkecil dari gambar atau grafik digital yang membentuk gambar, video, atau teks pada layar perangkat digital. Pixel, singkatan dari "picture element," biasanya berupa titik atau kotak kecil yang disusun secara 2D pada layar monitor. Jumlah pixel dalam layar, yang disebut resolusi (misalnya 1920 x 1080), menentukan kualitas dan ketajaman gambar-semakin banyak pixel, semakin baik kualitasnya.</p>

    <p>Setiap pixel memiliki warna yang ditentukan oleh kombinasi tiga komponen warna dasar: merah (Red), hijau (Green), dan biru (Blue) atau RGB. Sistem warna ini memungkinkan jutaan variasi warna, tergantung pada jumlah bit yang dialokasikan per komponen warna, seperti 8-bit (256 warna), 24-bit (16,7 juta warna), atau 30-bit (lebih dari 1 miliar warna). Ukuran fisik pixel bergantung pada resolusi layar; pada resolusi lebih rendah, pixel tampak lebih besar dan gambar terlihat kurang halus.</p>

    <p>Singkatnya, pixel adalah blok bangunan dasar gambar digital yang menentukan tampilan visual dan kualitas warna pada layar elektronik.</p>
</div>

`,

//pertemuan 2
"Pertemuan 2": `
  <div style="font-family: 'Segoe UI', sans-serif; line-height: 1.6;">
    <h1 style="color:#2c3e50;">🟡 Pertemuan 2: Titik dan Palet Warna</h1>

    <h2>1. Membaca dan Menulis Pixel</h2>
    <p>Piksel adalah titik terkecil yang membentuk gambar digital atau tampilan pada layar monitor. Setiap gambar digital terdiri dari berjuta-juta piksel yang tersusun dalam baris dan kolom. Ukuran kepadatan piksel ini diukur dengan satuan PPI (Pixels Per Inch), yaitu jumlah piksel yang ada dalam satu inci gambar atau layar secara horizontal dan vertikal.</p>

    <p>PPI menunjukkan seberapa rapat piksel-piksel tersebut berada dalam satu inci persegi. Semakin tinggi angka PPI, semakin banyak piksel dalam satu inci, sehingga gambar atau tampilan layar menjadi lebih tajam dan detail. Misalnya, gambar berukuran 200 x 200 piksel yang tersebar dalam satu inci persegi akan memiliki resolusi 200 x 200 PPI.</p>

    <p>Setiap piksel pada gambar hitam-putih biasanya menggunakan 8 bit (1 byte) data, sedangkan gambar berwarna menggunakan skema RGB (Merah, Hijau, Biru) yang masing-masing komponen warna menggunakan 8 bit, sehingga total 24 bit (3 byte) per piksel. Ini disebut kedalaman bit gambar, yang menentukan kualitas warna dan detail gambar.</p>

    <p>Resolusi layar monitor ditentukan oleh jumlah total pikselnya, misalnya 1024 x 768 piksel berarti layar tersebut memiliki 786.432 piksel. Namun, ketajaman gambar juga dipengaruhi oleh PPI - layar dengan PPI tinggi akan menampilkan gambar yang lebih jelas dan detail.</p>

    <p>Contoh praktis: Kamera digital dengan resolusi 6,3 megapiksel menghasilkan gambar 3072 x 2048 piksel. Jika gambar ini dicetak pada ukuran 4x6 inci, maka PPI-nya adalah 512 (3072 piksel dibagi 6 inci), yang sangat tinggi dan menghasilkan cetakan foto sangat tajam. Namun, jika dicetak dalam ukuran poster besar 20x30 inci, PPI-nya turun menjadi sekitar 102,4, sehingga detail gambar berkurang.</p>

    <p>Singkatnya, PPI adalah ukuran penting untuk menentukan kualitas gambar digital di layar maupun cetak. Semakin tinggi PPI, semakin tajam dan detail gambar yang bisa ditampilkan atau dicetak.</p>

    <h2>2. Membuat Palet Warna</h2>
    <h4 style="color:#2980b9;">A. Pengertian Palet warna</h4>
    <p>Palet warna atau color palette adalah kumpulan warna yang disusun dan dipadukan untuk menciptakan kombinasi warna yang indah dan serasi. Palet ini biasanya terdiri dari 2 hingga 5 warna yang dipilih agar cocok satu sama lain, sehingga membuat desain atau gambar menjadi lebih menarik dan enak dipandang.</p>

    <p>Dalam dunia digital, warna pada gambar biasanya direpresentasikan menggunakan model RGB (Merah, Hijau, Biru), yang merupakan warna dasar cahaya pada layar. Sedangkan untuk cetakan, digunakan model CMYK (Cyan, Magenta, Yellow, Black), yang merupakan warna dasar tinta. Kedua model warna ini membantu dalam menciptakan berbagai warna dengan menggabungkan warna-warna dasar tersebut dalam proporsi tertentu.</p>

    <p>Palet warna sangat penting dalam desain karena membantu desainer memilih warna yang tepat dan menjaga konsistensi visual. Dengan palet warna yang harmonis, sebuah karya akan terlihat lebih profesional, menarik, dan mudah diterima oleh mata.</p>

  <h4 style="color: #708090;">Contoh warna:</h4>
  <div style="display: flex; gap: 50px; align-items: flex-start;">
  <div>
      <h4>RGB</h4>
      <div style="display: flex; gap: 10px;">
        <div style="width:50px; height:50px; background:red;"></div>
        <div style="width:50px; height:50px; background:green;"></div>
        <div style="width:50px; height:50px; background:blue;"></div>
      </div>
  </div>
    <div>
      <h4>CMYK</h4>
      <div style="display: flex; gap: 10px;">
        <div style="width:50px; height:50px; background:cyan;"></div>
        <div style="width:50px; height:50px; background:black;"></div>
        <div style="width:50px; height:50px; background:yellow;"></div>
        <div style="width:50px; height:50px; background:magenta;"></div>
      </div>
    </div>
  </div>

    <h4 style="color:#2980b9;">B. Cara Membuat Palet Warna</h4>
    <p>1) Buka Adobe InDesign, dan buka File > New > Document, dan buat dokumen dengan ukuran apapun.</p>
    <p>2) Lalu untuk menampilkan panel swatches klik menu Window > Color > Swatches dan pilih Swatch Warna Baru dari menu drop-down panel (dapat diakses disudut kanan bawah).</p>
    <p>3) Untuk menambahkan warna baru pada swatches.Klik ikon yang berada pada pojok kanan atas pada panel,lalu pilih new color swatch.</p>
    <p>4) Dan warna yang telah dibuat tadi berada pada paling bawah panel.</p>


    <h2>3. RGB Dan HSV</h2>
    <h4 style="color:#2980b9;">A. RGB(RedGreenBlue)</h4>
    <p>Model warna RGB adalah model warna aditif yang menggunakan tiga warna primer cahaya: merah (Red), hijau (Green), dan biru (Blue). Dalam model ini, warna-warna tersebut dicampur bersama dalam berbagai proporsi intensitas untuk menghasilkan berbagai warna lain. Jika ketiga warna primer ini memiliki intensitas nol, hasilnya adalah warna hitam (tanpa cahaya), sedangkan jika ketiganya memiliki intensitas penuh, hasilnya adalah warna putih (cahaya penuh)</p>

    <p>Prinsip kerja RGB adalah pencampuran warna aditif, di mana tiga berkas cahaya warna primer ditumpangkan untuk membentuk spektrum warna yang luas. Setiap warna primer dapat memiliki 256 tingkat intensitas, sehingga secara teoritis menghasilkan lebih dari 16 juta kombinasi warna berbeda (256 x 256 x 256 = 16.777.216 warna)<p>

    <p>Model warna RGB banyak digunakan untuk menampilkan gambar pada perangkat elektronik seperti televisi, layar komputer, kamera digital, dan perangkat berbasis cahaya lainnya. Warna-warna yang dihasilkan oleh model ini bergantung pada perangkat karena variasi elemen warna dan respons perangkat terhadap intensitas warna primer</p>

    <p>Singkatnya, RGB adalah sistem warna aditif yang menciptakan warna dengan menambahkan cahaya merah, hijau, dan biru dalam intensitas berbeda, menghasilkan spektrum warna yang luas dan digunakan secara luas dalam teknologi tampilan digital</p>

      <h3>Konversi RGB ke HSV</h3>
      <div class="rgb">
      <div class="input-section">
        <label>R (0-255): <input id="r" type="number" min="0" ></label> <br>
        <label>G (0-255): <input id="g" type="number" min="0" ></label> <br>
        <label>B (0-255): <input id="b" type="number" min="0" ></label> <br>
          <button onclick="konversi()">Konversi Ke HSV</button>
      </div>

          <div class="preview-box" id="previewWarna"></div>
          
      <div class="output-rgb">
          <pre id="output" ></pre>
      </div>
    </div>

        <h3>Konversi HSV ke RGB</h3>
      <div class="container2">
      <div class="input-section">
          <label>H (0 - 360): <input type="number" id="h" value="0"></lebel><br />
          <label>S (0,00 - 1): <input type="number" step="0.01" id="s" value="1"></label><br />
          <label>V (0,00 - 1): <input type="number" step="0.01" id="v" value="1"></label><br />
          <button onclick="hsvKeRgb()">Konversi ke RGB</button>
      </div>

          <div class="preview-box" id="preview-hsv"></div>
          
      <div class="output-section">
          <pre id="output-hsv"></pre>
      </div>
    </div>


  `,


//pertemuan 3
  "Pertemuan 3": `<div style="font-family: 'Segoe UI', sans-serif; line-height: 1.6;">
    <h1 style="color:#2c3e50;"> Pertemuan 3: ALGORITMA GARIS DAN POLIGON</h1>

    <h2>1. Algoritma Pembentukan Garis</h2>
    
    <p>Ilmu grafis merupakan cabang geometri dasar yang digunakan untuk membuat objek kompleks, dengan titik dan garis sebagai elemen utamanya. Sejak zaman nenek moyang, konsep titik dan garis sudah dikenal, terbukti dari goresan di dinding gua yang kemudian membentuk gambar dan akhirnya berkembang menjadi huruf/alfabet sebagai media komunikasi.</p>
    
    <p>Garis tidak hanya membentuk kontur, tetapi juga menjelaskan gerak dan bentuk dalam dua maupun tiga dimensi. Dalam grafika komputer, pembentukan garis melibatkan algoritma, seperti algoritma Bresenham untuk menggambar garis lurus. Algoritma sendiri adalah inti dari ilmu informatika, digunakan dalam berbagai bidang seperti jaringan komputer dan pencarian pola teks.</p>

    <p>Istilah "algoritma" berasal dari nama ilmuwan Arab, Al-Khuwarizmi, yang menulis buku “al jabar wal-muqabala”. Dari buku inilah juga muncul istilah 'aljabar' (algebra).</p>

    <h4 style="color:#2980b9;">A. Titik</h4>
    <p>Sebuah titik dalam grafika komputer didefinisikan sebagai posisi tertentu dalam suatu sistem koordinat, baik koordinat kartesius maupun polar. Namun, yang paling umum digunakan adalah koordinat kartesius, di mana posisi titik ditentukan oleh pasangan angka (x, y) yang menunjukkan letak pada sumbu horizontal (x) dan vertikal (y)</p>

    <h4>Contoh</h4>
    <div style="display: flex;">
    <div>
      <label>A(x,y): <input id="ax" style="width: 60px; margin: 5px;"> <input id="ay" style="width: 60px; margin: 5px;"></label><br>
      <label>B(x,y): <input id="bx" style="width: 60px; margin: 5px;"> <input id="by" style="width: 60px; margin: 5px;"></label><br>
      <label>C(x,y): <input id="cx" style="width: 60px; margin: 5px;"> <input id="cy" style="width: 60px; margin: 5px;"></label><br>
      <label>D(x,y): <input id="dx" style="width: 60px; margin: 5px;"> <input id="dy" style="width: 60px; margin: 5px;"></label><br>
      <label>E(x,y): <input id="ex" style="width: 60px; margin: 5px;"> <input id="ey" style="width: 60px; margin: 5px;"></label><br>
      <button onclick="gambarTitikKartesius()">Gambar Titik</button>
    </div>
    <canvas id="canvasKartesius" width="600" height="250" style="border: 1px solid #000; margin-left: 60px;"></canvas>
    </div>
    <pre class="titik" id="penjelasanKartesius" style="white-space: pre-wrap; margin-top: 20px; font-family: monospace;"></pre>

    <h4 style="color:#2980b9;">B. Garis</h4>
    <p>Pada pembahasan ini, garis adalah kumpulan titik yang dihubungkan dari titik awal ke titik akhir, biasanya dinyatakan dengan persamaan y = mx + c, di mana m adalah gradien dan c adalah konstanta. Dalam pembuatan garis lurus, efisiensi algoritma sangat penting, terutama untuk aplikasi grafis modern yang kompleks, sehingga digunakan beberapa algoritma seperti Brute Force, DDA (Digital Differential Analyzer), dan Bresenham untuk menghasilkan gambar garis dengan kualitas maksimal.</p>

    <div style="display: flex">
    <div style="margin-top: 10px;">
    <label>X: <input type="number" id="inputX" value="50" ></label><br>
    <label>Y: <input type="number" id="inputY" value="50" ></label><br>
    <label>Z: <input type="number" id="inputZ" value="50" ></label><br>
    <label>Arah Sumbu Ke Atas:</label><br>
        <select id="mode">
          <option value="default">Default (Z ke atas)</option>  
          <option value="zUp">Z mengarah ke atas</option>
          <option value="yUp">Y mengarah ke atas</option>
        </select><br>
    <button onclick="garis()">Tampilkan Titik</button><br>
    </div>
    <canvas id="kanvas" width="400" height="400" style="margin-left: 50px; margin-top: 5px;"></canvas>
    </div><br>

    <div class="garis" id="penjelasan" ></div>


    <h4 style="color:#2980b9;">C. Algoritma Brute Force</h4>
    <div style="display: flex;">
    <div>
      <label>A(x,y): <input id="ba" style="width: 60px"> <input id="bi" style="width: 60px"></label>
      <label>B(x,y): <input id="ta" style="width: 60px"> <input id="ti" style="width: 60px"></label><br>
      <label>C(x,y): <input id="cu" style="width: 60px"> <input id="ci" style="width: 60px"></label>
      <label>D(x,y): <input id="da" style="width: 60px"> <input id="du" style="width: 60px"></label><br>
      <label>E(x,y): <input id="el" style="width: 60px"> <input id="yi" style="width: 60px"></label>
      <label>F(x,y): <input id="fx" style="width: 60px"> <input id="fy" style="width: 60px"></label><br>
      <label>G(x,y): <input id="gx" style="width: 60px"> <input id="gy" style="width: 60px"></label><br><br>
      <button onclick="inputforum()">Gambar Titik</button>
    </div>
    <div class="lebels1" style="margin-left: 60px; margin-top:-5px;">
      <div class="y-labels" id="y-labels"></div>
      <div>
        <div class="grid" id="grid"></div>
        <div class="x-labels" id="x-labels"></div>
      </div>
    </div>  
    </div>

  

  


    `,

    //pertemuan 4
    "Pertemuan 4": `
      <h1>◉ Pertemuan 4 : ALGORITMA LINGKARAN DAN ELIPS</h1>
      <h2>1. Algoritma Pembuatan Lingkaran</h2>
      <h4>b. Midpoint Algorithm</h4>
      <div class="pert4" >
        <label for="centerX">Pusat X:</label>
        <input type="number" id="centerX" value="0" style="width: 60px;"><br>
        <label for="centerY">Pusat Y:</label>
        <input type="number" id="centerY" value="0" style="width: 60px;"><br>
        <label for="radius">Jari-jari:</label>
        <input type="number" id="radius" value="8" style="width: 60px;"><br>
        <button onclick="gambarLingkaran()">Gambar Lingkaran</button>
      </div>

      <div class="container1">
        <canvas id="kanvas" width="400" height="400"></canvas>
        <div class="log" id="output"></div>
      </div>
    `,


//pertemuan 5
"Pertemuan 5": `

      <div style="font-family: 'Segoe UI', sans-serif; line-height: 1.6;" >
      <h1 style="color:#2c3e50;"> Pertemuan 5: ALGORITMA GARIS DAN POLIGON</h1>

      <h2>Kurva Bezier - Interaktif</h2>
      
      <div style="display:flex;">
      <div class="input-group" style="margin-top: 40px;" >
          <label>Titik Kontrol (x0, y0): <input type="number" id="x0" value="50" style="width: 60px; margin: 5px;"> 
          <input type="number" id="y0" value="300" style="width: 60px; margin: 5px;"></label><br>
          <label>Titik Kontrol (x1, y1): <input type="number" id="x1" value="150" style="width: 60px; margin: 5px;"> 
          <input type="number" id="y1" value="100" style="width: 60px; margin: 5px;"></label><br>
          <label>Titik Kontrol (x2, y2): <input type="number" id="x2" value="300" style="width: 60px; margin: 5px;"> 
          <input type="number" id="y2" value="100" style="width: 60px; margin: 5px;"></label><br>
          <label>Titik Kontrol (x3, y3): <input type="number" id="x3" value="400" style="width: 60px; margin: 5px;"> 
          <input type="number" id="y3" value="300" style="width: 60px; margin: 5px;"></label><br>

          <label>Δt & Nilai t: <input type="number" step="0.01" id="dt" value="0.05" style="width: 60px; margin: 5px;"></label><br>
          <button onclick="hitungKurva()">Hitung & Gambar</button>
          </div>
          <canvas id="bezierCanvas" width="500" height="400" style="border: 1px solid #000; margin-left: 100px;"></canvas>
      </div>

      <div style="max-width: 800px; margin: 0 auto; margin-right: 500px;">

      <div style="display:flex;">
      <div class="output" id="outputMath">
          <strong>Jumlah titik: </strong><span id="jumlahTitik"></span>
          <table id="tabelHasil" style="border-collapse: collapse; width:500px; border-collapse: collapse;">
              <thead>
                  <tr><th>t</th><th>X(t)</th><th>Y(t)</th></tr>
              </thead>
              <tbody></tbody>
          </table>
      </div>
      <div class="penjelasan-bawah" id="penjelasan" style=" width:200%; height:100%; margin-left: 40px;"></div>
      </div>
      `,

      //pertemua 6
      "Pertemuan 6": `
  
      <div style="font-family: 'Segoe UI', sans-serif; line-height: 1.6;" >
      <h1 style="color:#2c3e50;"> Pertemuan 6: ALGORITMA PEWARNAAN BIDANG</h1>
      <h3>Pewarnaan Graf Bipartit (Input & Gambar Berdampingan)</h3>

      <div class="pert-6">
        <div class="form-section">
          <form id="nodeForm">
            <table class="tabel" id="nodeTable">
              <thead>
                <tr>
                  <th>Nama Simpul</th>
                  <th>Derajat</th>
                  <th>Warna</th>
                  <th>Hapus</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="td"><input type="text" value="v1"></td>
                  <td class="td"><input type="number" value="4"></td>
                  <td class="td"><input type="color" value="#ff0000"></td>
                  <td class="td"><button type="button" onclick="hapusBaris(this)">✖</button></td>
                </tr>
                <tr>
                  <td class="td"><input type="text" value="v2"></td>
                  <td class="td"><input type="number" value="4"></td>
                  <td class="td"><input type="color" value="#ff0000"></td>
                  <td class="td"><button type="button" onclick="hapusBaris(this)">✖</button></td>
                </tr>
                <tr>
                  <td class="td"><input type="text" value="v3"></td>
                  <td class="td"><input type="number" value="2"></td>
                  <td class="td"><input type="color" value="#0000ff"></td>
                  <td class="td"><button type="button" onclick="hapusBaris(this)">✖</button></td>
                </tr>
                <tr>
                  <td class="td"><input type="text" value="v4"></td>
                  <td class="td"><input type="number" value="2"></td>
                  <td class="td"><input type="color" value="#00ff00"></td>
                  <td class="td"><button type="button" onclick="hapusBaris(this)">✖</button></td>
                </tr>
                <tr>
                  <td class="td"><input type="text" value="v5"></td>
                  <td class="td"><input type="number" value="2"></td>
                  <td class="td"><input type="color" value="#00ff00"></td>
                  <td class="td"><button type="button" onclick="hapusBaris(this)">✖</button></td>
                </tr>
                <tr>
                  <td class="td"><input type="text" value="v6"></td>
                  <td class="td"><input type="number" value="2"></td>
                  <td class="td"><input type="color" value="#0000ff"></td>
                  <td class="td"><button type="button" onclick="hapusBaris(this)">✖</button></td>
                </tr>
              </tbody>
            </table>
            <button class="bt" type="submit">Proses Pewarnaan</button>
          </form>
        </div>

        <div class="cnvs6">
          <canvas class="pert6" id="canvas" width="700" height="400"></canvas>
          <div id="result"></div>
        </div>
      </div>

          
      `,

      //pert 7
      "Pertemuan 7": `
      <div style="font-family: 'Segoe UI', sans-serif; line-height: 1.6;" >
      <h1 style="color:#2c3e50;"> Pertemuan 7: PROYEKSI GEOMETRI BIDANG</h1>
      </div>

      <h1>🏠 Proyeksi Geometri Rumah 3D Interaktif</h1>
      <select class="select" id="proyeksi" onchange="gambarProyeksi()">
        <option value="">🔽️ Pilih Jenis Proyeksi</option>
        <option value="orthographic">Orthographic</option>
        <option value="isometric">Isometric</option>
        <option value="dimetric">Dimetric</option>
        <option value="trimetric">Trimetric</option>
        <option value="oblique">Oblique</option>
        <option value="perspective">Perspektif</option>
      </select> <br>
      <canvas class="pert7" id="kanvas7" width="400" height="300"></canvas>
      <div class="box1" id="penjelasan7">
        <div class="judul">Bentuk Awal:</div>
        Ini adalah rumah 3D sederhana dengan dinding dan atap segitiga.
      </div>
  


    `,

      //pertemuan 8
    "Pertemuan 8": `
      <div style="font-family: 'Segoe UI', sans-serif; line-height: 1.6;" >
      <h1 style="color:#2c3e50;"> Pertemuan 8: TRANSFORMASI,TRANSLASI DAN ROTASI</h1>

      <h2>1. Pengertian Tranformasi</h2>

      <pTransformasi affine dalam grafika komputer 2D memiliki empat tujuan utama berdasarkan sumber yang tersedia:  

      <p>a. Merubah/menyesuaikan komposisi pemandangan  <br>
      Transformasi memungkinkan penataan ulang elemen visual seperti mengatur tata letak objek dalam scene untuk menciptakan komposisi yang harmonis.</p>

      <p>b. Memudahkan pembuatan objek simetris <br>
      Dengan operasi rotasi dan penskalaan, objek simetris dapat dibuat secara efisien tanpa perlu menggambar ulang bagian yang identik.</p>

      <p>c. Melihat objek dari sudut pandang berbeda  <br>
      Rotasi dan shearing memungkinkan visualisasi objek dari berbagai angle untuk analisis desain atau presentasi.</p>  

      <p>d. Animasi komputer <br>
      Translasi dan rotasi digunakan untuk menggerakkan objek antar lokasi dalam frame animasi secara terkontrol.<p/>  

      Transformasi affine menjaga integritas bentuk objek selama proses modifikasi karena hanya mengubah posisi, orientasi, dan skala tanpa deformasi.

      <h2>3. Rotasi</h2>

      <div style="display: flex;">
      <div>
        <label>A(x,y):</label>
        <input id="ax" type="number" value="0" style="width: 60px; margin: 5px;">
        <input id="ay" type="number" value="0" style="width: 60px; margin: 5px;"><br>
        <label>B(x,y):</label>
        <input id="bx" type="number" value="0" style="width: 60px; margin: 5px;">
        <input id="by" type="number" value="0" style="width: 60px; margin: 5px;"><br>
        <label>C(x,y):</label>
        <input id="cx" type="number" value="0" style="width: 60px; margin: 5px;">
        <input id="cy" type="number" value="0" style="width: 60px; margin: 5px;"><br><br>

        <label  >Sudut Rotasi (°):</label>
        <input id="angle" type="number" value="0"><br>

        <button onclick="gambar()">Rotasi</button>
        </div>
        
        <canvas id="kanvas" width="400" height="400" style="border: 1px solid #000; margin-left: 60px; margin-top: 5px  "></canvas>
        </div><br>

        <!-- Penjelasan Rotasi Akan Muncul Setelah Tombol Diklik -->
        <div class="pert8" id="penjelasan">
        </div>

      

    `,

          //pertemuan 9
    "Pertemuan 9": `
    <body onload="window.drawDilatasi9()">

<h2 style="text-align:center;">Gambar 9.1 – Dilatasi dan Penjelasan Sejajar</h2>

<canvas class="pert9" id="kanvas9" width="700" height="250"></canvas>

<!-- ✅ Penjelasan 3 kolom sejajar langsung sama posisi gambar -->
<div class="penjelasan-grid">
  <div class="penjelasan9">
    <div class="judul9">Refleksi terhadap Sumbu X</div>
    Matriks:
    <pre class="pre"><code>[ 1  0 ]
[ 0 -1 ]</code></pre>
    Langkah:
    <ol>
      <li>Objek diangkat</li>
      <li>Diputar 180° terhadap sumbu X</li>
      <li>Diletakkan kembali di posisi berlawanan</li>
      <li>Refleksi membalik nilai y</li>
    </ol>
  </div>

  <div class="penjelasan9">
    <div class="judul9">Refleksi terhadap Sumbu Y</div>
    Matriks:
    <pre class="pre"><code>[ -1  0 ]
[  0  1 ]</code></pre>
    Langkah:
    <ol>
      <li>Objek diangkat</li>
      <li>Diputar 180° terhadap sumbu Y</li>
      <li>Diletakkan kembali di posisi berlawanan</li>
      <li>Refleksi membalik nilai x</li>
    </ol>
  </div>

  <div class="penjelasan9">
    <div class="judul9">Refleksi terhadap Pusat (Rotasi 180°)</div>
    Matriks:
    <pre class="pre"><code>[ -1  0 ]
[  0 -1 ]</code></pre>
    Langkah:
    <ol>
      <li>Translasi ke titik pusat koordinat</li>
      <li>Diputar 180° terhadap asal</li>
      <li>Dikembalikan ke posisi semula</li>
      <li>Membalik nilai x dan y sekaligus</li>
    </ol>
  </div>
</div>
</body>

    `,

    
          //pertemuan 10
    "Pertemuan 10": `

    <div style="font-family: 'Segoe UI', sans-serif; line-height: 1.6;" >
      <h1 style="color:#2c3e50;"> Pertemuan 10: ALGORITMA PEWARNAAN BIDANG</h1></h1>
        
  <h2>1. Struktur Viewing – Window & Viewport</h2>
  <label>Lebar Window: <input id="viewWindowW" type="number" value="200"></label>
  <label>Tinggi Window: <input id="viewWindowH" type="number" value="120"></label>
  <label>Lebar Viewport: <input id="viewViewportW" type="number" value="120"></label>
  <label>Tinggi Viewport: <input id="viewViewportH" type="number" value="80"></label>
  <button onclick="drawViewing()">Update Viewing</button>
  <br><br>
  <div class="canvas-container">
  <canvas id="viewingCanvas" width="600" height="300"></canvas>
  <p id="viewingText" style="flex: 1;"></p>
</div>

  <h2>2. Clipping Garis – Cohen-Sutherland</h2>
  <label>x1: <input id="clipX1" type="number" value="50"></label>
  <label>y1: <input id="clipY1" type="number" value="30"></label>
  <label>x2: <input id="clipX2" type="number" value="350"></label>
  <label>y2: <input id="clipY2" type="number" value="250"></label>
  <button onclick="drawCustomLine()">Gambar Garis Manual</button>
  <br><br>
  <div style="display: flex; gap: 20px; align-items: flex-start;">
  <canvas id="clipCanvas" width="400" height="300"></canvas>
  
</div>

<pre style="background: #f9f9f9; border-left: 5px solid #4CAF50; padding: 15px; font-family: 'Courier New', monospace; font-size: 14px; line-height: 1.6; white-space: pre-wrap; overflow-x: auto;">

<p id="clipText" ></p>
🔷 Cohen-Sutherland Line Clipping
Window: x_min, x_max, y_min, y_max

Kode 4-bit posisi titik terhadap window:
  1000 → Atas
  0100 → Bawah
  0010 → Kanan
  0001 → Kiri

Aturan pemotongan:
  1️⃣ Jika kedua titik = 0000 → Garis **di dalam**, tampilkan seluruhnya.
  2️⃣ Jika (kode1 & kode2) ≠ 0 → Garis **di luar**, buang semuanya.
  3️⃣ Jika berbeda → Garis **melintasi window**, potong bagian yang di dalam saja.

Warna hasil clipping:
  🟩 Hijau: Seluruh garis di dalam window
  ⬜ Abu-abu: Garis di luar window
  🔴🟠🔵 Warna lain: Garis terpotong, hanya bagian dalam window yang ditampilkan
</pre>


  <h2>3. Polygon Clipping</h2>
  <button onclick="showBeforePolygon()">Sebelum Clip</button>
  <button onclick="showAfterPolygon()">Setelah Clip</button>
  <div style="display: flex; gap: 20px; align-items: flex-start;">
  <canvas id="polyCanvas" width="400" height="300"></canvas>
  <p id="polyText" style="flex: 1;"></p>
</div>

  <h2>4. Curve Clipping</h2>
  <label>Pusat X: <input id="circleX" type="number" value="200" /></label>
  <label>Pusat Y: <input id="circleY" type="number" value="125" /></label>
  <label>Radius: <input id="radius" type="number" value="80" /></label>
  <button onclick="drawCurveClipping()">Update Lingkaran</button>
  <div style="display: flex; gap: 20px; align-items: flex-start;">
  <canvas class="curve" id="curveCanvas" width="400" height="300"></canvas>
  <p id="curveText" style="flex: 1;"></p>
</div>

    `,

        //pert 11
    "Pertemuan 11": `


    <div style="font-family: 'Segoe UI', sans-serif; line-height: 1.6;" >
      <h1 style="color:#2c3e50;"> Pertemuan 11: ANTIALIASING</h1></h1>
        
<h2>🖼️ Simulasi Anti-Aliasing</h2>

<div style="text-align: center;">
  <label class="label11" for="jenis">Pilih Jenis Anti-Aliasing:</label><br />
  <select class="select11" id="jenis">
    <option value="fxaa">FXAA</option>
    <option value="msaa">MSAA</option>
    <option value="txaa">TXAA</option>
  </select>
</div>

<div class="container11">
  <div class="info">
    <canvas class="canvas11" id="kanvas11" width="400" height="200"></canvas>
    <div id="penjelasan11" class="penjelasan-detail"></div>
  </div>

  <div class="gambar-box">
    <img id="gambar11" src="" alt="Perbandingan Anti-Aliasing" />
    <div id="label11"></div>
    <div id="fallback" class="fallback"></div>
  </div>
</div>


    `,

    //pert 12

    "Pertemuan 12": `

    <div style="font-family: 'Segoe UI', sans-serif; line-height: 1.6;" >
      <h1 style="color:#2c3e50;"> Pertemuan 12: GRAFIK 3DIMENSI</h1></h1>
    
          <h2>Point of View (FOV) Interaktif</h2>

    <div class="form-group">
      <label>Objek di dalam FOV → X: <input type="number" id="xDalam" value="300"> Y: <input type="number" id="yDalam" value="180"></label>
      <br>
      <label>Objek di luar FOV → X: <input type="number" id="xLuar" value="50"> Y: <input type="number" id="yLuar" value="130"></label>
      <br>
      <button id="btnGambarUlang">Gambar Ulang</button>

    </div>
  
    <canvas class="cnvs12" id="fovCanvas" width="600" height="400"></canvas>
  
    
    <div class="explanation">
    <p>Geser nilai posisi X & Y dari objek, lalu tekan <b>Gambar Ulang</b> untuk melihat perubahan posisi terhadap FOV (Field of View).</p>
      <h3>🧠 Penjelasan Cara Kerja</h3>
      <ul>
        <li><b>Kamera</b> digambarkan sebagai titik di posisi tetap (100, 200).</li>
        <li><b>FOV (Field of View)</b> dibentuk dari dua garis putus-putus yang mewakili sudut pandang kamera ke kiri dan kanan.</li>
        <li><b>Objek di dalam FOV</b> akan digambar dengan warna <span style="color:green;font-weight:bold;">hijau</span> dan diberi label.</li>
        <li><b>Objek di luar FOV</b> akan digambar dengan warna <span style="color:red;font-weight:bold;">merah</span> dan diberi label juga.</li>
        <li><b>Input posisi objek</b> dapat diubah. Setelah diklik tombol "Gambar Ulang", semua gambar akan diperbarui.</li>
      </ul>
      
    </div>

    `,
    


//pert 13
    "Pertemuan 13": `
  <div style="font-family: 'Segoe UI', sans-serif; line-height: 1.6;" >
  <h1 style="color:#2c3e50;"> Pertemuan 13: PEMROGRAMAN KOMPUTER GRAFIK MENGUNAKAN API</h1>
  <div style="display: flex;">
  <div>
    <canvas class="canvas13" id="kanvas13" width="400" height="400"></canvas><br>
    <button class="button13" onclick="gantiWarna()">🎨 Ganti Warna Acak</button>
  </div>

  <!-- KANAN: Penjelasan + Warna Aktif -->
  <div class="pert13">
    <h3>🧠 Cara Kerja Program</h3>
    <div class="penjelasan13">
      <p><b>1. Kanvas & WebGL:</b> Tempat gambar, WebGL buat gambar lewat GPU.</p>
      <p><b>2. Titik Segitiga:</b> Ada 3 titik: atas, kiri, dan kanan. Setiap titik punya warna.</p>
      <p><b>3. Gradasi:</b> Karena tiap titik warnanya beda, bagian dalam segitiga jadi warna campuran.</p>
      <p><b>4. Muter Otomatis:</b> Shader memutar posisi titik-titik segitiga terus-terusan.</p>
      <p><b>5. Ganti Warna:</b> Kalau klik tombol, warna titik diganti acak dan tampil di bawah ini:</p>

      <div class="warna-box" id="warnaList">
        <b>🎨 Warna Titik Sekarang:</b>
        <div class="warna-item"><div class="dot" id="dot1"></div> <span id="t1">Titik Atas: Merah</span></div>
        <div class="warna-item"><div class="dot" id="dot2"></div> <span id="t2">Titik Kiri: Hijau</span></div>
        <div class="warna-item"><div class="dot" id="dot3"></div> <span id="t3">Titik Kanan: Biru</span></div>
      </div>
    </div>
  </div>

  </div>
`,

    //pert 14
    "Pertemuan 14": `

    <div style="font-family: 'Segoe UI', sans-serif; line-height: 1.6;" >
    <h1 style="color:#2c3e50;"> Pertemuan 14: APLIKASI GRAFIKA KOMPUTER</h1>
    
    <canvas id="kanvas" width="500" height="300" style="background-color: black;
      display: block;
      margin: 0 auto;"></canvas>
    `,

    //tgs
    "Tugas Dashboard": `

    
    <div class="ds">
      <h2  class="h2">Pembelian Produk</h2>
  
      <div class="form">
        <input type="text" id="nama" placeholder="Nama Produk" style="width:100px;" >
        <input type="number" id="jumlah" placeholder="Jumlah" min="1">
        <button class="tmbl" onclick="tambahProduk()">Tambah</button>
      </div>
  
      <ul id="daftar"></ul>
      <p id="ttl"></p>
  
      <div class="charts">
        <canvas class="cnvs" id="lineChart"></canvas>
        <canvas class="cnvs" id="pieChart"></canvas>
      </div>
  
      <div class="pnjlsn" id="pnjlsn">
        <!-- pnjlsn otomatis muncul di sini -->
      </div>
    </div>
    `,

  };
 })();