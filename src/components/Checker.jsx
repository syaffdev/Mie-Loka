export default function Checker({ a = "var(--green)", b = "var(--cream)" }) {
  return (
    <div
      className="checker"
      style={{ "--a": a, "--b": b }}
      aria-hidden="true"
    />
  );
}
