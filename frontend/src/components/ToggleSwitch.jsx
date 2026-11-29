function ToggleSwitch({
  label,
  description,
  checked,
  onChange
}) {
  return (
    <div className="flex items-center justify-between
    gap-4 py-4 border-b border-slate-100">

      <div>
        <p className="font-medium text-slate-800">
          {label}
        </p>

        <p className="text-sm text-slate-500 mt-1">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 shrink-0
        rounded-full transition-colors cursor-pointer
        ${checked ? "bg-teal-600" : "bg-slate-300"}`}
      >

        <span
          className={`absolute top-1 left-1 w-4 h-4
          bg-white rounded-full transition-transform
          ${checked ? "translate-x-5" : "translate-x-0"}`}
        />

      </button>

    </div>
  );
}

export default ToggleSwitch;