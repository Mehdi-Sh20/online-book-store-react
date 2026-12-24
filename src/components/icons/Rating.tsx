import StarIcon from "./StarIcons";

export default function Rating() {

  return (
    <div className="flex w-20">
      {[...Array(5)].map((_, i) => (
          <StarIcon key={i} />
      ))}
    </div>
  )
}
