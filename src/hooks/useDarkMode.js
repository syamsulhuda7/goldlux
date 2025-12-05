export default function useDarkMode() {
  const toggle = () => {
    const html = document.documentElement;
    html.classList.toggle("dark");
  };

  return { toggle };
}
