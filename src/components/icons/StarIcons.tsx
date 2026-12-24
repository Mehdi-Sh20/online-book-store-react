
export default function StarIcon({ size = 32, color = "#c2890e" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color}
    >
      <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.857 1.48 8.25L12 18.896l-7.416 4.517 1.48-8.25L0 9.306l8.332-1.151z"/>
    </svg>
  );
}
