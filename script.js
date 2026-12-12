    const items = [
      { t: "Mountains", s: "Peaks above the clouds at sunrise", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=70" },
      { t: "Ocean", s: "Deep blue waves rolling into the shore", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=70" },
      { t: "Forest", s: "Quiet paths under tall green canopies", img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=70" },
      { t: "Desert", s: "Golden dunes stretching to the horizon", img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900&q=70" },
      { t: "City", s: "Neon lights and late night streets", img: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=900&q=70" },
    ];
    const gallery = document.getElementById("gallery");
    gallery.innerHTML = items.map((it, i) => `
      <div class="panel ${i === 0 ? "active" : ""}" style="--d:${i * 0.1}s; background-image:url('${it.img}')" data-i="${i}">
        <div class="info">
          <div class="label">${it.t}</div>
          <div class="sub">${it.s}</div>
        </div>
      </div>`).join("");

    gallery.addEventListener("click", e => {
      const p = e.target.closest(".panel");
      if (!p) return;
      gallery.querySelectorAll(".panel").forEach(x => x.classList.toggle("active", x === p));
    });
  
