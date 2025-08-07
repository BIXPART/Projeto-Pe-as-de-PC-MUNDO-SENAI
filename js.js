    let ligado = false;

    function alternarPC() {
      const monitor = document.getElementById("monitor");
      const monitorContent = document.getElementById("monitor-content");
      const somLigando = document.getElementById("somLigando");
      const somDesligando = document.getElementById("somDesligando");

      if (!ligado) {
        monitorContent.style.display = "block";
        somLigando.play();
        monitor.src = "monitor-ligado.png";
      } else {
        monitorContent.style.display = "none";
        somDesligando.play();
        monitor.src = "monitor-desligado.png";
      }

      ligado = !ligado;
    }