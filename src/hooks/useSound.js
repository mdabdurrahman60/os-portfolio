const cache = {};

const useSound = () => {
  const play = (name) => {
    try {
      if (!cache[name]) {
        cache[name] = new Audio(`/sounds/${name}.mp3`);
        cache[name].volume = 0.3;
      }
      cache[name].currentTime = 0;
      cache[name].play().catch(() => {});
    } catch {}
  };

  return { play };
};

export default useSound;