export function Header() {
  return (
    <header className="h-[88px] bg-rusty-sidebar border-b border-rusty-border flex items-center justify-between px-4 lg:px-8 flex-shrink-0">
      {/* Logo - Visible on mobile */}
      <div className="flex items-center gap-4">
        <a href="/" className="lg:hidden flex items-center">
          <svg className="w-8 h-8" viewBox="0 0 37 42" fill="none">
            <g clipPath="url(#clip0)">
              <path d="M35.8029 34.1586C35.4657 34.0574 35.073 34.1388 34.724 34.7317L29.3849 34.7476L28.6312 36.836C28.5493 37.0623 28.3998 37.2581 28.2029 37.3964C28.0059 37.5348 27.7712 37.6092 27.5305 37.6095L28.5618 34.7497H27.7804L27.0287 36.834C26.9465 37.0605 26.7965 37.2563 26.5993 37.3946C26.402 37.533 26.1669 37.6073 25.926 37.6076L26.9573 34.7516H26.1758L25.4322 36.836C25.3507 37.0627 25.2013 37.2587 25.0043 37.3972C24.8073 37.5357 24.5722 37.6099 24.3314 37.6095L25.3608 34.7575L19.6092 34.7735H15.6644C15.7353 34.505 15.893 34.2678 16.1129 34.0984C16.3328 33.9291 16.6026 33.8372 16.8801 33.8372H19.8551L24.4167 17.715H16.3744C14.2761 24.4067 12.1777 31.9611 10.0794 38.8272C9.72439 39.9855 10.5832 41.4056 11.795 41.4235C19.2245 41.5087 26.6539 41.3401 34.0853 41.4235C34.2914 41.4261 34.4926 41.3602 34.657 41.236C34.8215 41.1116 34.94 40.9363 34.9937 40.7372L36.4513 35.3724C36.5213 35.1255 36.4928 34.861 36.3719 34.6347C36.251 34.4083 36.047 34.2376 35.8029 34.1586Z" fill="url(#paint0_linear_header)"/>
              <linearGradient id="paint0_linear_header" x1="31.7113" y1="3.77836" x2="17.37" y2="60.3501" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF922E"/>
                <stop offset="1" stopColor="#FFC239"/>
              </linearGradient>
            </g>
          </svg>
        </a>

        {/* Desktop Logo */}
        <a href="/" className="hidden lg:flex items-center">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/256995fb33315af310ce046ad8248ab4d8b0024f?width=320"
            alt="RustyLoot"
            className="h-10 w-auto"
          />
        </a>
      </div>

      {/* Center Icons */}
      <div className="hidden md:flex items-center gap-6">
        <svg className="w-5 h-5 text-rusty-text-muted" viewBox="0 0 20 20" fill="none">
          <path d="M18.8846 6.13861C17.4341 9.41384 15.9836 12.6424 14.3517 15.9176C14.0176 16.7904 13.4368 17.5392 12.6851 18.0669C11.9333 18.5945 11.0453 18.8768 10.1362 18.8768C9.22697 18.8768 8.33865 18.5945 7.58694 18.0669C6.83515 17.5392 6.25443 16.7904 5.92027 15.9176L1.11539 6.13861L10 1.10754L18.8846 6.13861Z" stroke="currentColor" strokeWidth="1.11058" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <svg className="w-5 h-5 text-rusty-text-muted" viewBox="0 0 20 22" fill="none">
          <path d="M17.9187 12.7372C17.9187 14.3572 17.3624 15.9109 16.3724 17.0564C15.3824 18.2019 14.0396 18.8454 12.6395 18.8454" stroke="currentColor" strokeWidth="1.19982" strokeMiterlimit="10"/>
          <path d="M2.08105 8.37446C2.08105 7.45713 2.28606 6.5488 2.68432 5.70139C3.08258 4.85398 3.66629 4.08413 4.4021 3.43581C5.1379 2.78749 6.01137 2.27344 6.97257 1.92303C7.93376 1.57264 8.96383 1.39275 10.0038 1.39368C12.103 1.39368 14.1162 2.12916 15.6005 3.43832C17.0848 4.74747 17.9187 6.52304 17.9187 8.37446" stroke="currentColor" strokeWidth="1.19982" strokeMiterlimit="10"/>
        </svg>
        <svg className="w-5 h-5 text-rusty-text-muted" viewBox="0 0 20 18" fill="none">
          <path d="M14.1241 17.1277H16.2772C17.7162 17.1277 18.8828 15.9621 18.8828 14.5244C18.8828 12.3677 17.1329 10.6194 14.9744 10.6194H14.1241" stroke="currentColor" strokeWidth="1.11035" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12.538 7.36513C14.2902 7.36513 15.7105 5.90819 15.7105 4.11097C15.7105 2.31375 14.2902 0.856812 12.538 0.856812" stroke="currentColor" strokeWidth="1.11035" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <svg className="w-5 h-5 text-rusty-gold" viewBox="0 0 20 22" fill="none">
          <path d="M12.8179 7.59317L12.9542 7.88218L13.2701 7.93033L19.1467 8.82623C19.1937 8.83431 19.2316 8.84343 19.2615 8.85231C19.24 8.88374 19.2082 8.92382 19.1622 8.97229L14.9116 13.3185L14.6993 13.5355L14.7485 13.8351L15.7544 19.967C15.7566 19.9862 15.7595 20.0283 15.7599 20.1015C15.7475 20.095 15.7339 20.0875 15.7192 20.0787L15.7101 20.0733L15.7007 20.0681L10.4395 17.1684L10.1499 17.0088L9.86034 17.1684L4.59949 20.0681L4.59103 20.0729C4.56815 20.0859 4.54774 20.0966 4.5297 20.105C4.53013 20.0995 4.53071 20.0928 4.53146 20.0849C4.53421 20.056 4.53864 20.0178 4.54516 19.9694L5.55145 13.8351L5.60068 13.535L5.38777 13.318L1.13454 8.98093C1.08949 8.92902 1.05824 8.8863 1.037 8.85271C1.06707 8.84367 1.10529 8.83447 1.15305 8.82623L7.02992 7.93033L7.3458 7.88218L7.48211 7.59318L10.1185 2.00322L10.1217 1.99658L10.1246 1.98986C10.1334 1.97 10.1419 1.95211 10.1501 1.93604C10.1582 1.95206 10.1667 1.9699 10.1754 1.98969L10.1785 1.99649L10.1816 2.00321L12.8179 7.59317Z" stroke="currentColor" strokeWidth="1.19982"/>
        </svg>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        {/* Language Selector */}
        <button className="hidden sm:flex items-center gap-2 bg-[#20273D] rounded-sm px-3 py-2">
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/237e7947b21aa2f955a8503d8dc8d848eebe9ba6?width=50" 
            alt="EN" 
            className="w-6 h-[18px]"
          />
          <span className="text-white text-sm uppercase font-oswald">En</span>
          <svg className="w-3 h-2 transform rotate-90" viewBox="0 0 7 14" fill="none">
            <path d="M0 7.37548C2.8309e-08 7.59136 0.0803395 7.80729 0.240655 7.97194L5.29049 13.1532C5.61172 13.4828 6.13254 13.4828 6.45364 13.1532C6.77473 12.8237 6.77473 12.2895 6.45364 11.9598L1.98533 7.37548L6.45332 2.7909C6.77442 2.4615 6.77442 1.9271 6.45332 1.5977C6.13222 1.2679 5.61157 1.2679 5.29034 1.5977L0.240472 6.77885C0.0801834 6.94358 -2.832e-08 7.15952 0 7.37548Z" fill="#48488B"/>
          </svg>
        </button>

        {/* Menu Button */}
        <button className="w-10 h-10 bg-cover bg-center rounded-sm flex items-center justify-center" style={{ backgroundImage: "url('https://api.builder.io/api/v1/image/assets/TEMP/10d1db0eb89abe50e22c3981761b6effea756404?width=80')" }}>
          <div className="space-y-[6px]">
            <div className="w-5 h-0.5 bg-rusty-dark"></div>
            <div className="w-5 h-0.5 bg-rusty-dark"></div>
            <div className="w-5 h-0.5 bg-rusty-dark"></div>
          </div>
        </button>
      </div>
    </header>
  );
}
