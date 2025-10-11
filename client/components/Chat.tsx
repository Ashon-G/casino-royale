export function Chat() {
  const messages = [
    { user: "janalleman", text: "wtf", badge: "default" },
    { user: "janalleman", text: "i just won upgrader and its not giving me my item", badge: "default" },
    { user: "NotTerry", text: "Did you click off of the pop up? If you did it'll auto sell it for you with +5% and you'll receive the balance automatically.", badge: "badge", emoji: "happy-pepe" },
    { user: "janalleman", text: "no i think its lag or soomething bc when i try to upgrade again ita says game active", badge: "default" },
    { user: "janalleman", text: "oh i got it", badge: "default" },
    { user: "NotTerry", text: "", badge: "badge", emoji: "happy-pepe" },
    { user: "ZergsRustStakebanditcamp.com", text: "Tomorrow I get to cf :)", badge: "gold" },
    { user: "ZergsRustStakebanditcamp.com", text: "And hopefully I end this 7 loss stream", badge: "gold" },
    { user: "ZergsRustStakebanditcamp.com", text: "Streak*", badge: "gold" },
  ];

  return (
    <aside className="w-80 bg-rusty-sidebar border-l border-rusty-border flex flex-col h-screen flex-shrink-0">
      {/* Header */}
      <div className="h-[88px] flex items-center justify-between px-6 border-b border-rusty-border">
        <h2 className="text-white text-xl font-oswald font-semibold uppercase">live chat</h2>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-rusty-gold rounded-full animate-pulse"></span>
          <span className="text-rusty-gold text-sm font-oswald uppercase">39 online</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 scrollbar-thin scrollbar-thumb-rusty-border scrollbar-track-transparent">
        {messages.map((msg, i) => (
          <div key={i} className="flex gap-3">
            <div className={`w-8 h-8 rounded-full p-0.5 flex-shrink-0 ${
              msg.badge === "gold" ? "bg-gradient-to-b from-[#FFE4BA] to-[#E3983E]" :
              msg.badge === "badge" ? "bg-gradient-to-b from-[#CA83F5] to-[#643BF7]" :
              "bg-gradient-to-b from-[#A1745C] to-[#5E3A2D]"
            }`}>
              <div className="w-full h-full bg-rusty-sidebar rounded-full p-0.5">
                <img 
                  src={`https://api.builder.io/api/v1/image/assets/TEMP/${
                    msg.badge === "gold" ? "4463915411a78265bf778327a7cb4a0e5c07000d" :
                    msg.badge === "badge" ? "a05b2398d1624d3977385c8ca680f7b476e58b24" :
                    "0369bda45ed19d71cb82d26a903e8b9ec761e7e8"
                  }?width=48`}
                  alt=""
                  className="w-full h-full rounded-full"
                />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                {msg.badge === "badge" && (
                  <img 
                    src="https://api.builder.io/api/v1/image/assets/TEMP/170ad7060b85a6cc2e6ce84bb4f9501c50363a6a?width=48" 
                    alt="" 
                    className="w-6 h-5"
                  />
                )}
                {msg.badge === "gold" && (
                  <img 
                    src="https://api.builder.io/api/v1/image/assets/TEMP/02480594e6dac4637a167fba5a57961185ba4d5e?width=48" 
                    alt="" 
                    className="w-6 h-[17px]"
                  />
                )}
                {msg.badge === "default" && (
                  <img 
                    src="https://api.builder.io/api/v1/image/assets/TEMP/2a2ccde2382885b3f72dbef011aa0ccaea3d5caa?width=48" 
                    alt="" 
                    className="w-6 h-[25px]"
                  />
                )}
                <span className="text-rusty-text-secondary text-sm truncate">{msg.user}</span>
              </div>
              {msg.text ? (
                <p className="text-[#F3EBFB] text-sm leading-relaxed break-words">{msg.text}</p>
              ) : msg.emoji && (
                <img 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/8f09f133b413459b9d5d98a6f29f040bf73dcf09?width=56" 
                  alt="" 
                  className="w-7 h-7"
                />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="bg-rusty-chat-bg px-6 py-5 space-y-3">
        {/* Room Selector */}
        <div className="flex gap-1">
          <button className="flex items-center gap-1 bg-[#22273E] rounded-sm px-2 py-1.5 text-xs">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/b0e448c3acffe59472c7e8ddce555f02882a7642?width=34" 
              alt="EN" 
              className="w-[17px] h-3"
            />
            <span className="text-white">EN room</span>
          </button>
          <button className="flex items-center gap-1 bg-rusty-dark rounded-sm px-2 py-1.5 text-xs">
            <svg className="w-[18px] h-3" viewBox="0 0 19 12" fill="none">
              <path d="M18.8861 7.7085H0.0957642V11.8841H18.8861V7.7085Z" fill="#DF3A3D"/>
              <path d="M18.8861 0.0532227H0.0957642V4.22883H18.8861V0.0532227Z" fill="white"/>
              <path d="M18.8861 4.229H0.0957642V7.70868H18.8861V4.229Z" fill="#05539D"/>
            </svg>
            <span className="text-rusty-text-muted">RU room</span>
          </button>
          <button className="flex items-center gap-1 bg-rusty-dark rounded-sm px-2 py-1.5 text-xs">
            <svg className="w-[18px] h-3" viewBox="0 0 19 12" fill="none">
              <path d="M18.5938 8.87994H0.59375V11.7599H18.5938V8.87994Z" fill="#C60B1E"/>
              <path d="M18.5938 3.11993H0.59375V8.87993H18.5938V3.11993Z" fill="#FFC400"/>
              <path d="M18.5938 0.23999H0.59375V3.11999H18.5938V0.23999Z" fill="#C60B1E"/>
            </svg>
            <span className="text-rusty-text-muted">ES room</span>
          </button>
        </div>

        {/* Input */}
        <div className="relative">
          <textarea 
            placeholder=""
            className="w-full bg-[#22273E] border border-rusty-border rounded text-white text-sm px-3 py-3 pr-10 resize-none focus:outline-none focus:border-rusty-gold/50"
            rows={2}
          />
          <button className="absolute right-3 top-3">
            <svg className="w-[22px] h-[22px]" viewBox="0 0 22 22" fill="none">
              <path d="M11.0001 22C13.9175 22 16.7154 20.8411 18.7783 18.7782C20.8412 16.7153 22.0002 13.9174 22.0002 11C22.0002 8.08262 20.8412 5.28473 18.7783 3.22183C16.7154 1.15893 13.9175 0 11.0001 0C8.08268 0 5.28477 1.15893 3.22185 3.22183C1.15893 5.28473 0 8.08262 0 11C0 13.9174 1.15893 16.7153 3.22185 18.7782C5.28477 20.8411 8.08268 22 11.0001 22Z" fill="#FFC701"/>
              <path d="M9.6121 8.5801C9.6121 9.67306 8.99079 10.5601 8.22524 10.5601C7.45969 10.5601 6.83838 9.67306 6.83838 8.5801C6.83838 7.48714 7.45969 6.6001 8.22524 6.6001C8.99079 6.6001 9.6121 7.48714 9.6121 8.5801ZM15.1595 8.5801C15.1595 9.67306 14.5382 10.5601 13.7727 10.5601C13.0071 10.5601 12.3858 9.67306 12.3858 8.5801C12.3858 7.48714 13.0071 6.6001 13.7727 6.6001C14.5382 6.6001 15.1595 7.48714 15.1595 8.5801Z" fill="#161B2A"/>
              <path d="M5.8467 13.3049C6.00596 13.2264 6.19523 13.2051 6.37287 13.2458C6.55051 13.2864 6.70196 13.3856 6.79392 13.5216C7.21984 14.1519 7.83275 14.6753 8.57095 15.039C9.30914 15.4028 10.1466 15.5941 10.9989 15.5937C11.8512 15.5941 12.6886 15.4028 13.4268 15.039C14.165 14.6753 14.7779 14.1519 15.2038 13.5216C15.249 13.4537 15.3095 13.3941 15.3818 13.3463C15.4541 13.2985 15.5367 13.2633 15.625 13.2428C15.7132 13.2224 15.8054 13.217 15.896 13.2271C15.9867 13.2372 16.0742 13.2624 16.1534 13.3015C16.2326 13.3405 16.3019 13.3926 16.3575 13.4546C16.413 13.5166 16.4537 13.5874 16.4771 13.6629C16.5004 13.7384 16.5061 13.817 16.4937 13.8944C16.4813 13.9718 16.4511 14.0463 16.4049 14.1136C15.8572 14.9239 15.0692 15.5968 14.1202 16.0645C13.1712 16.5321 12.0947 16.7781 10.9989 16.7777C9.90312 16.7781 8.82655 16.5321 7.87754 16.0645C6.92852 15.5968 6.14054 14.9239 5.5929 14.1136C5.50095 13.9776 5.47603 13.816 5.52363 13.6644C5.57122 13.5127 5.68743 13.3834 5.8467 13.3049Z" fill="#161B2A"/>
            </svg>
          </button>
        </div>

        {/* Chat Rules */}
        <button className="flex items-center gap-2 text-white text-xs font-semibold">
          <span>Chat rules</span>
          <svg className="w-[14px] h-[14px]" viewBox="0 0 15 14" fill="none">
            <path d="M7.40625 0C6.02178 0 4.6684 0.410543 3.51726 1.17971C2.36612 1.94888 1.46891 3.04213 0.939096 4.32122C0.409283 5.6003 0.27066 7.00776 0.540756 8.36563C0.810853 9.7235 1.47754 10.9708 2.45651 11.9497C3.43547 12.9287 4.68275 13.5954 6.04062 13.8655C7.39849 14.1356 8.80595 13.997 10.085 13.4672C11.3641 12.9373 12.4573 12.0401 13.2266 10.889C13.9958 9.73785 14.4062 8.38447 14.4062 7C14.404 5.14416 13.6658 3.36495 12.3535 2.05267C11.0413 0.74039 9.26209 0.00218939 7.40625 0Z" fill="white"/>
            <path d="M9.95699 5.54555C9.95771 5.94225 9.86885 6.334 9.69706 6.69157C9.52526 7.04914 9.27495 7.3633 8.9648 7.61064L8.96371 7.61151C8.50133 7.96982 8.18865 8.48723 8.08646 9.0632L8.07181 9.14573H7.98799H6.6949H6.58278L6.59556 9.03434C6.65334 8.53046 6.81144 8.04325 7.06052 7.60145C7.30946 7.15988 7.64424 6.77261 8.04515 6.46242C8.1893 6.34689 8.30412 6.19893 8.38024 6.0306C8.45649 5.86202 8.49177 5.67779 8.48319 5.49297C8.47461 5.30815 8.42243 5.12798 8.3309 4.96719C8.2394 4.80644 8.11117 4.66962 7.9567 4.5679C7.78408 4.45511 7.58548 4.38833 7.37978 4.37393C7.17416 4.35954 6.96827 4.39796 6.78167 4.48554C6.5837 4.58051 6.41756 4.73093 6.30343 4.91852C6.18923 5.10622 6.13203 5.32307 6.13877 5.54268L6.13886 5.54573C6.13886 5.74103 6.06123 5.92833 5.92314 6.06642C5.78504 6.20452 5.59775 6.2821 5.40245 6.2821C5.20715 6.2821 5.01986 6.20452 4.88176 6.06642C4.7439 5.92856 4.66634 5.74165 4.66609 5.5467C4.65644 5.03829 4.7968 4.53829 5.06966 4.10918C5.34268 3.67981 5.73624 3.34046 6.2011 3.13358C6.61258 2.94971 7.06373 2.8724 7.51295 2.90878C7.9622 2.94517 8.39506 3.0941 8.77159 3.34183C9.13564 3.58282 9.43462 3.91033 9.64141 4.29484C9.84819 4.67932 9.95661 5.109 9.95699 5.54555Z" fill="#161B2A" stroke="#161B2A" strokeWidth="0.2"/>
            <path d="M8.0479 10.0003V9.90028H7.9479H6.67518H6.57518V10.0003V11.273V11.373H6.67518H7.9479H8.0479V11.273V10.0003Z" fill="#161B2A" stroke="#161B2A" strokeWidth="0.2"/>
          </svg>
        </button>
      </div>
    </aside>
  );
}
