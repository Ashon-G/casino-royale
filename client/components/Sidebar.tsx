import { cn } from "@/lib/utils";

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  badge?: string;
  balance?: string;
  active?: boolean;
}

function NavItem({ icon, label, badge, balance, active }: NavItemProps) {
  return (
    <a 
      href="#" 
      className={cn(
        "flex flex-col items-center gap-2 px-4 py-3 relative transition-colors",
        active ? "bg-rusty-gold/10" : "hover:bg-rusty-bg/50"
      )}
    >
      <div className="w-6 h-6 flex items-center justify-center">
        {icon}
      </div>
      <p className="text-rusty-text-muted text-xs uppercase font-medium text-center leading-tight">
        {label}
      </p>
      {balance && (
        <p className="bg-rusty-nav-bg text-rusty-text-tertiary text-[10px] px-2 py-1 leading-none">
          {balance}
        </p>
      )}
      {badge && (
        <span className="absolute top-2 right-3 bg-[#FF4A59] text-white text-[8px] px-1 py-0.5 rounded-sm font-oswald">
          {badge}
        </span>
      )}
    </a>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-[87px] bg-rusty-sidebar border-r border-rusty-border flex-shrink-0">
      {/* Logo */}
      <div className="h-[88px] flex items-center justify-center bg-rusty-gold/10 border-b border-rusty-border">
        <a href="/" className="w-12 h-12 flex items-center justify-center rounded-full border border-rusty-gold p-1">
          <svg className="w-10 h-10" viewBox="0 0 37 42" fill="none">
            <g clipPath="url(#clip0)">
              <path d="M35.8029 34.1586C35.4657 34.0574 35.073 34.1388 34.724 34.7317L29.3849 34.7476L28.6312 36.836C28.5493 37.0623 28.3998 37.2581 28.2029 37.3964C28.0059 37.5348 27.7712 37.6092 27.5305 37.6095L28.5618 34.7497H27.7804L27.0287 36.834C26.9465 37.0605 26.7965 37.2563 26.5993 37.3946C26.402 37.533 26.1669 37.6073 25.926 37.6076L26.9573 34.7516H26.1758L25.4322 36.836C25.3507 37.0627 25.2013 37.2587 25.0043 37.3972C24.8073 37.5357 24.5722 37.6099 24.3314 37.6095L25.3608 34.7575L19.6092 34.7735H15.6644C15.7353 34.505 15.893 34.2678 16.1129 34.0984C16.3328 33.9291 16.6026 33.8372 16.8801 33.8372H19.8551L24.4167 17.715H16.3744C14.2761 24.4067 12.1777 31.9611 10.0794 38.8272C9.72439 39.9855 10.5832 41.4056 11.795 41.4235C19.2245 41.5087 26.6539 41.3401 34.0853 41.4235C34.2914 41.4261 34.4926 41.3602 34.657 41.236C34.8215 41.1116 34.94 40.9363 34.9937 40.7372L36.4513 35.3724C36.5213 35.1255 36.4928 34.861 36.3719 34.6347C36.251 34.4083 36.047 34.2376 35.8029 34.1586Z" fill="url(#paint0_linear)"/>
              <linearGradient id="paint0_linear" x1="31.7113" y1="3.77836" x2="17.37" y2="60.3501" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF922E"/>
                <stop offset="1" stopColor="#FFC239"/>
              </linearGradient>
            </g>
            <defs>
              <clipPath id="clip0">
                <rect width="36.9091" height="42" fill="white" transform="translate(0.0454712)"/>
              </clipPath>
            </defs>
          </svg>
        </a>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col py-4 gap-3 overflow-y-auto">
        <NavItem
          icon={
            <svg className="w-5 h-5" viewBox="0 0 21 20" fill="none">
              <path d="M7.52898 0.625H2.16667C1.59137 0.625 1.125 1.09137 1.125 1.66667V7.02898C1.125 7.60428 1.59137 8.07065 2.16667 8.07065H7.52898C8.10428 8.07065 8.57065 7.60428 8.57065 7.02898V1.66667C8.57065 1.09137 8.10428 0.625 7.52898 0.625Z" stroke="#3B436B" strokeWidth="1.25"/>
              <path d="M7.52898 11.9293H2.16667C1.59137 11.9293 1.125 12.3957 1.125 12.971V18.3333C1.125 18.9086 1.59137 19.375 2.16667 19.375H7.52898C8.10428 19.375 8.57065 18.9086 8.57065 18.3333V12.971C8.57065 12.3957 8.10428 11.9293 7.52898 11.9293Z" stroke="#2D3660" strokeWidth="1.25"/>
              <path d="M18.8335 0.625H13.4712C12.8959 0.625 12.4295 1.09137 12.4295 1.66667V7.02898C12.4295 7.60428 12.8959 8.07065 13.4712 8.07065H18.8335C19.4088 8.07065 19.8752 7.60428 19.8752 7.02898V1.66667C19.8752 1.09137 19.4088 0.625 18.8335 0.625Z" stroke="#4D5B97" strokeWidth="1.25"/>
              <path d="M18.8335 11.9293H13.4712C12.8959 11.9293 12.4295 12.3957 12.4295 12.971V18.3333C12.4295 18.9086 12.8959 19.375 13.4712 19.375H18.8335C19.4088 19.375 19.8752 18.9086 19.8752 18.3333V12.971C19.8752 12.3957 19.4088 11.9293 18.8335 11.9293Z" stroke="#3B436B" strokeWidth="1.25"/>
            </svg>
          }
          label="main"
          active
        />

        <NavItem
          icon={
            <svg className="w-[26px] h-[26px]" viewBox="0 0 27 26" fill="none">
              <path d="M22.762 20.6245C21.6385 21.9942 20.2248 23.0973 18.6231 23.854C17.0213 24.6107 15.2715 25.0021 13.5 25C10.3174 25 7.2651 23.7357 5.01467 21.4853C2.76423 19.2349 1.5 16.1826 1.5 13" stroke="#3B436B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M1.5 13C1.5 9.81737 2.76423 6.76518 5.01467 4.51475C7.2651 2.26431 10.3174 1 13.5 1" stroke="#4D5B97" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13.5 1C16.6826 1 19.7349 2.26431 21.9853 4.51475C24.2357 6.76518 25.5 9.81737 25.5 13C25.5053 15.7831 24.5367 18.4805 22.762 20.6244" stroke="#2D3660" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13.5 19C16.8137 19 19.5 16.3137 19.5 13C19.5 9.68629 16.8137 7 13.5 7C10.1863 7 7.5 9.68629 7.5 13C7.5 16.3137 10.1863 19 13.5 19Z" stroke="#3B436B" strokeWidth="1.5"/>
            </svg>
          }
          label="jackpot"
          balance="$ 0"
        />

        <NavItem
          icon={
            <svg className="w-[26px] h-[29px]" viewBox="0 0 27 29" fill="none">
              <path d="M13.5718 18.3103C15.9238 18.3103 17.8304 16.4037 17.8304 14.0517C17.8304 11.6997 15.9238 9.79309 13.5718 9.79309C11.2198 9.79309 9.31317 11.6997 9.31317 14.0517C9.31317 16.4037 11.2198 18.3103 13.5718 18.3103Z" stroke="#3B436B" strokeWidth="1.34483"/>
              <path d="M13.5 15.6207C14.3665 15.6207 15.069 14.9183 15.069 14.0518C15.069 13.1852 14.3665 12.4828 13.5 12.4828C12.6335 12.4828 11.931 13.1852 11.931 14.0518C11.931 14.9183 12.6335 15.6207 13.5 15.6207Z" stroke="#3B436B" strokeWidth="1.34483"/>
            </svg>
          }
          label="coinflip"
          balance="$ 5280"
        />

        <NavItem
          icon={
            <svg className="w-[30px] h-[33px]" viewBox="0 0 31 33" fill="none">
              <path d="M15.546 23.2046C19.3615 23.2046 22.4545 20.1116 22.4545 16.2962C22.4545 12.4808 19.3615 9.38782 15.546 9.38782C11.7306 9.38782 8.63763 12.4808 8.63763 16.2962C8.63763 20.1116 11.7306 23.2046 15.546 23.2046Z" stroke="#3B436B" strokeWidth="1.32353"/>
              <path d="M15.5453 18.7761C17.0128 18.7761 18.2024 17.6261 18.2024 16.2076C18.2024 14.789 17.0128 13.639 15.5453 13.639C14.0779 13.639 12.8882 14.789 12.8882 16.2076C12.8882 17.6261 14.0779 18.7761 15.5453 18.7761Z" stroke="#4D5B97" strokeWidth="1.32353"/>
            </svg>
          }
          label="mines"
        />

        <NavItem
          icon={
            <svg className="w-[26px] h-[26px]" viewBox="0 0 27 26" fill="none">
              <path d="M13.4998 9.89339C16.0074 9.89339 18.0402 7.86056 18.0402 5.35295C18.0402 2.84533 16.0074 0.8125 13.4998 0.8125C10.9922 0.8125 8.95935 2.84533 8.95935 5.35295C8.95935 7.86056 10.9922 9.89339 13.4998 9.89339Z" stroke="#2D3660" strokeWidth="1.625"/>
              <path d="M5.85295 25.1876C8.36056 25.1876 10.3934 23.1548 10.3934 20.6471C10.3934 18.1395 8.36056 16.1067 5.85295 16.1067C3.34533 16.1067 1.3125 18.1395 1.3125 20.6471C1.3125 23.1548 3.34533 25.1876 5.85295 25.1876Z" stroke="#4D5B97" strokeWidth="1.625"/>
              <path d="M21.1466 25.1876C23.6542 25.1876 25.687 23.1548 25.687 20.6471C25.687 18.1395 23.6542 16.1067 21.1466 16.1067C18.639 16.1067 16.6061 18.1395 16.6061 20.6471C16.6061 23.1548 18.639 25.1876 21.1466 25.1876Z" stroke="#3B436B" strokeWidth="1.625"/>
            </svg>
          }
          label="plinko"
        />

        <NavItem
          icon={
            <svg className="w-[32px] h-[32px]" viewBox="0 0 33 32" fill="none">
              <path d="M12.7766 19.7228L14.3896 18.1099" stroke="#3B436B" strokeWidth="1.41176" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18.819 13.681L20.2226 12.2773" stroke="#3B436B" strokeWidth="1.41176" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12.7766 12.2773L14.1804 13.681" stroke="#3B436B" strokeWidth="1.41176" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18.819 18.319L20.2226 19.7227" stroke="#3B436B" strokeWidth="1.41176" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M24.486 23.9862C28.8966 19.5755 28.8966 12.4245 24.486 8.01384C20.0753 3.60322 12.9244 3.60322 8.51372 8.01384C4.10309 12.4245 4.10309 19.5755 8.51372 23.9862C12.9244 28.3968 20.0753 28.3968 24.486 23.9862Z" stroke="#4D5B97" strokeWidth="1.41176" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
          label="wheel"
        />

        <NavItem
          icon={
            <svg className="w-[24px] h-[26px]" viewBox="0 0 25 26" fill="none">
              <mask id="mask0" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="25" height="26">
                <path d="M24.5 0H0.5V25.3271H24.5V0Z" fill="white"/>
              </mask>
              <g mask="url(#mask0)">
                <path d="M1.20605 7.3882V16.4235L12.5002 9.74114L23.7943 16.4235V7.3882L12.5002 0.705811L1.20605 7.3882Z" stroke="#4D5B97" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M23.7943 20.7812L12.5002 14.0989L1.20605 20.7812" stroke="#3B436B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M1.20605 24.6212L12.5002 17.9388L23.7943 24.6212" stroke="#2D3660" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
            </svg>
          }
          label="upgrader"
          badge="NEW!"
        />

        <NavItem
          icon={
            <svg className="w-[25px] h-[25px]" viewBox="0 0 25 25" fill="none">
              <path d="M15.02 18.0701L3.14001 6.36013C1.79407 5.04168 1.02469 3.24408 1 1.36013C2.88453 1.33283 4.7034 2.05175 6.06 3.36012L17.95 15.0701L15.02 18.0701Z" stroke="#4D5B97" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20.0494 17.6797L23.3994 20.9697C23.5669 21.1361 23.6998 21.3339 23.7905 21.5519C23.8812 21.7698 23.9279 22.0036 23.9279 22.2397C23.9279 22.4758 23.8812 22.7095 23.7905 22.9275C23.6998 23.1455 23.5669 23.3433 23.3994 23.5097C23.0646 23.8389 22.6139 24.0234 22.1444 24.0234C21.6749 24.0234 21.2242 23.8389 20.8894 23.5097L17.4893 20.1997" stroke="#4D5B97" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
          label="pvp mines"
          balance="$ 0"
          badge="NEW!"
        />
      </nav>

      {/* Info Icon at Bottom */}
      <div className="h-[88px] flex items-center justify-center border-t border-rusty-border">
        <svg className="w-6 h-6 text-rusty-text-muted" viewBox="0 0 25 24" fill="none">
          <mask id="mask1" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="25" height="24">
            <path d="M24.5 0H0.5V24H24.5V0Z" fill="white"/>
          </mask>
          <g mask="url(#mask1)">
            <path d="M12.4975 6.37207C13.2 6.37207 13.7638 6.93207 13.7644 7.63145C13.765 8.32707 13.1956 8.89957 12.5013 8.90082C11.8088 8.90207 11.235 8.32895 11.2344 7.63582C11.2338 6.93645 11.7969 6.37269 12.4975 6.37207Z" fill="currentColor"/>
            <path d="M11.5638 14.0087C11.5638 13.0018 11.5607 11.9943 11.5657 10.9875C11.5676 10.5712 11.8251 10.2225 12.2026 10.0962C12.5776 9.97121 13.0051 10.0806 13.227 10.4081C13.3388 10.5731 13.4282 10.7925 13.4295 10.9881C13.4439 12.9943 13.4407 15.0006 13.437 17.0068C13.4357 17.5556 13.0214 17.9606 12.4888 17.9556C11.9707 17.9506 11.5682 17.5443 11.5651 17.0056C11.5601 16.0062 11.5638 15.0074 11.5638 14.0087Z" fill="currentColor"/>
            <path d="M13.25 24H11.75C11.69 23.9869 11.6306 23.9656 11.57 23.9613C10.2913 23.8663 9.05188 23.5925 7.88062 23.0713C3.93 21.315 1.51813 18.3175 0.68375 14.0675C0.59875 13.6331 0.56 13.1894 0.5 12.75V11.25C0.51375 11.1819 0.529375 11.1144 0.54 11.0463C0.635 10.4381 0.691875 9.82125 0.83 9.22313C1.90375 4.57625 5.74 0.978125 10.4556 0.179375C10.885 0.106875 11.3188 0.059375 11.75 0C12.25 0 12.75 0 13.25 0C13.31 0.013125 13.37 0.02875 13.4306 0.03875C14.1825 0.168125 14.9594 0.21625 15.6831 0.43875C20.4231 1.8975 23.31 5.0675 24.3156 9.93188C24.405 10.3656 24.44 10.81 24.5006 11.25V12.75C24.4875 12.8106 24.4669 12.87 24.4619 12.9312C24.2513 15.5606 23.2875 17.8806 21.5569 19.8662C19.6963 22.0012 17.36 23.3212 14.5675 23.8181C14.1313 23.8956 13.6888 23.94 13.25 24ZM12.5031 1.875C6.91625 1.8725 2.38812 6.39187 2.375 11.9844C2.36188 17.575 6.9 22.1213 12.4963 22.1244C18.0825 22.1275 22.6112 17.6075 22.6244 12.0144C22.6381 6.42187 18.1018 1.87813 12.5031 1.875Z" fill="currentColor"/>
          </g>
        </svg>
      </div>
    </aside>
  );
}
