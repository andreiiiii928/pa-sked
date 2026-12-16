export default function Button({ children, ...props }) {
  return <button {...props} className="w-full rounded-xl bg-brand py-3 font-semibold text-white">{children}</button>
}
