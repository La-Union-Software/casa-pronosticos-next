import { useEffect, useRef } from "react";
import lottie, { AnimationItem } from "lottie-web";
import animationData from "@/assets/lottie/loader_et_lottie.json";

export default function Loader({ title = "", h = "h-[150px]" }) {
  const animationContainer = useRef<HTMLDivElement | null>(null);
  let animation: AnimationItem | undefined;

  useEffect(() => {
    if (animationContainer.current) {
      animation = lottie.loadAnimation({
        container: animationContainer.current,
        animationData: animationData,
        renderer: "svg",
        loop: true,
        autoplay: true,
      });
    }

    return () => {
      if (animation) {
        animation.destroy();
      }
    };
  }, []);

  return (
    <div className="flex-col justify-center items-center">
      <div className={`${h}`} ref={animationContainer}></div>
      <h2 className="text-xl font-semibold leading-7 text-primary-500 text-center">
        {title}
      </h2>
    </div>
  );
}