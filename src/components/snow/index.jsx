import { useEffect, useRef } from "react";
import snowflakeImg from "../../assets/snow.png"; // đường dẫn đến ảnh
import "./styles.scss";

const SnowCanvas = () => {
  const canvasRef = useRef(null);
  // Lưu tọa độ chuột, mặc định ở ngoài màn hình (-9999, -9999)
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const snowflakeImage = new Image();
    snowflakeImage.src = snowflakeImg;

    let fallingFlakes = [];
    // let settledFlakes = [];

    // Tạo 1 bông tuyết mới với vị trí, tốc độ và kích thước ngẫu nhiên
    const createFlake = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 4 + 5, // kích thước lớn hơn xíu
      speedY: Math.random() * 1 + 0.75,
      speedX: Math.random() * 0.5 - 0.25,
    });

    // Khởi tạo mảng tuyết đang rơi và tuyết đọng
    const initFlakes = (count) => {
      fallingFlakes = Array.from({ length: count }, () => createFlake());
      // settledFlakes = [];
    };

    // Hàm vẽ và cập nhật trạng thái từng frame
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // --- COMMENT HIỆU ỨNG TUYẾT ĐỌNG ---
      /*
      // Vẽ tuyết đã đọng (đứng yên trên mặt đất)
      settledFlakes.forEach((flake) => {
        ctx.drawImage(
          snowflakeImage,
          flake.x - flake.radius,
          flake.y - flake.radius,
          flake.radius * 2,
          flake.radius * 2
        );
      });
      */

      // Vẽ và cập nhật các bông tuyết đang rơi
      fallingFlakes.forEach((flake, i) => {
        const dx = flake.x - mouse.current.x;
        const dy = flake.y - mouse.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 50) {
          flake.x += (dx / dist) * 3;
          flake.y += (dy / dist) * 3;
        }

        flake.y += flake.speedY;
        flake.x += flake.speedX;

        // --- COMMENT XỬ LÝ CHUYỂN TUYẾT ĐANG RƠI THÀNH TUYẾT ĐỌNG ---
        /*
        if (flake.y + flake.radius >= height - 1) {
          settledFlakes.push({
            x: flake.x,
            y: height - flake.radius,
            radius: flake.radius,
          });
          fallingFlakes[i] = createFlake();
          fallingFlakes[i].y = 0;
        }
        */

        // Thay vào đó, reset trực tiếp khi chạm đáy mà không đọng
        if (flake.y + flake.radius >= height - 1) {
          fallingFlakes[i] = createFlake();
          fallingFlakes[i].y = 0;
        }

        if (flake.x < 0 || flake.x > width) {
          fallingFlakes[i] = createFlake();
          fallingFlakes[i].y = 0;
        }

        ctx.drawImage(
          snowflakeImage,
          flake.x - flake.radius,
          flake.y - flake.radius,
          flake.radius * 2,
          flake.radius * 2
        );
      });

      requestAnimationFrame(draw);
    };

    // Hàm xử lý khi resize màn hình
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initFlakes(150); // khởi tạo lại tuyết khi thay đổi kích thước
    };

    // Khi ảnh tải xong mới bắt đầu vẽ
    snowflakeImage.onload = () => {
      onResize();
      draw();
    };

    // Lắng nghe di chuyển chuột để cập nhật vị trí chuột
    const handleMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", handleMouseMove);

    // Cleanup khi component unmount
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="snow-canvas" />;
};

export default SnowCanvas;
