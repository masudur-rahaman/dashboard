export default function PlaceholderPage({ pageName }) {
  return (
    <div className="w-full min-h-[600px] flex flex-col items-center justify-center gap-4 p-8 rounded-[29px] bg-white/10 backdrop-blur-sm">
      <div className="w-20 h-20 rounded-full bg-pink-500/20 flex items-center justify-center">
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-pink-500"
        >
          <path
            d="M12 2L2 7V17L12 22L22 17V7L12 2Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 12L22 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 12V22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 12L2 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 className="text-gray-800 text-2xl font-semibold">{pageName}</h2>
      <p className="text-gray-600 text-center max-w-md">
        This page is currently under development. Continue prompting to add
        content to this section.
      </p>
    </div>
  );
}
