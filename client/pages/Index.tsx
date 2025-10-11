import { Layout } from "@/components/Layout";

export default function Index() {
  return (
    <Layout>
      <div className="relative">
        {/* Background Image */}
        <div className="absolute inset-0 pointer-events-none">
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/657be68bd7a73603e08d6e13145cda1753fe2c1e?width=2208" 
            alt="" 
            className="w-full h-auto"
          />
        </div>

        <div className="relative px-4 md:px-8 pt-4 pb-16">
          {/* Daily Cases Banner */}
          <div 
            className="relative bg-cover bg-center rounded-lg p-5 md:p-6 mb-10"
            style={{ backgroundImage: "url('https://api.builder.io/api/v1/image/assets/TEMP/9223c32dfea696f0f2c95854827a1ab7159b59b7?width=2080')" }}
          >
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl md:text-[32px] font-oswald font-bold text-rusty-gold uppercase leading-tight">
                    DAILY CASES
                  </h1>
                  <svg className="w-[14px] h-[14px] flex-shrink-0" viewBox="0 0 15 14" fill="none">
                    <path d="M7.26562 0C5.88116 0 4.52777 0.410543 3.37664 1.17971C2.2255 1.94888 1.32828 3.04213 0.798471 4.32122C0.268658 5.6003 0.130035 7.00776 0.400131 8.36563C0.670228 9.7235 1.33692 10.9708 2.31589 11.9497C3.29485 12.9287 4.54212 13.5954 5.89999 13.8655C7.25786 14.1356 8.66532 13.997 9.9444 13.4672C11.2235 12.9373 12.3167 12.0401 13.0859 10.889C13.8551 9.73785 14.2656 8.38447 14.2656 7C14.2634 5.14416 13.5252 3.36495 12.2129 2.05267C10.9006 0.74039 9.12146 0.00218939 7.26562 0Z" fill="white"/>
                    <path d="M9.95699 5.54555C9.95771 5.94225 9.86885 6.334 9.69706 6.69157C9.52526 7.04914 9.27495 7.3633 8.9648 7.61064L8.96371 7.61151C8.50133 7.96982 8.18865 8.48723 8.08646 9.0632L8.07181 9.14573H7.98799H6.6949H6.58278L6.59556 9.03434C6.65334 8.53046 6.81144 8.04325 7.06052 7.60145C7.30946 7.15988 7.64424 6.77261 8.04515 6.46242C8.1893 6.34689 8.30412 6.19893 8.38024 6.0306C8.45649 5.86202 8.49177 5.67779 8.48319 5.49297C8.47461 5.30815 8.42243 5.12798 8.3309 4.96719C8.2394 4.80644 8.11117 4.66962 7.9567 4.5679C7.78408 4.45511 7.58548 4.38833 7.37978 4.37393C7.17416 4.35954 6.96827 4.39796 6.78167 4.48554C6.5837 4.58051 6.41756 4.73093 6.30343 4.91852C6.18923 5.10622 6.13203 5.32307 6.13877 5.54268L6.13886 5.54573C6.13886 5.74103 6.06123 5.92833 5.92314 6.06642C5.78504 6.20452 5.59775 6.2821 5.40245 6.2821C5.20715 6.2821 5.01986 6.20452 4.88176 6.06642C4.7439 5.92856 4.66634 5.74165 4.66609 5.5467C4.65644 5.03829 4.7968 4.53829 5.06966 4.10918C5.34268 3.67981 5.73624 3.34046 6.2011 3.13358C6.61258 2.94971 7.06373 2.8724 7.51295 2.90878C7.9622 2.94517 8.39506 3.0941 8.77159 3.34183C9.13564 3.58282 9.43462 3.91033 9.64141 4.29484C9.84819 4.67932 9.95661 5.109 9.95699 5.54555Z" fill="#161B2A"/>
                  </svg>
                </div>
                <p className="text-white text-base md:text-lg leading-relaxed">
                  The daily free case is available for everyone. Deposit throughout the day to open up each deposit-based case.
                </p>
                <p className="text-white text-base md:text-lg leading-relaxed -mt-7">
                  <span className="font-normal">You can open </span>
                  <span className="font-bold">multiple</span>
                  <span className="font-normal"> deposit-based cases daily as long as you're eligible for them.</span>
                </p>
              </div>
              <div className="flex justify-center md:justify-end">
                <img 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/9944476d23fb104211f9b6af0e977122b07e2f1a?width=867" 
                  alt="Reward Cases" 
                  className="w-full max-w-[433px] h-auto"
                />
              </div>
            </div>
          </div>

          {/* Open Cases Section */}
          <div className="space-y-6 md:space-y-8">
            {/* Section Header */}
            <div className="flex items-center gap-4 md:gap-8">
              <div className="h-0.5 bg-gradient-to-r from-[#434B71] to-transparent flex-1 max-w-[384px]"></div>
              <h2 className="text-3xl md:text-[40px] font-oswald font-semibold text-white uppercase tracking-wide whitespace-nowrap">
                OPEN CASES
              </h2>
              <div className="h-0.5 bg-gradient-to-l from-[#434B71] to-transparent flex-1 max-w-[384px]"></div>
            </div>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-28">
              <div className="text-center">
                <p className="text-rusty-text-tertiary text-xs mb-1">Resets in</p>
                <p className="text-rusty-text-tertiary text-base font-oswald font-bold">00:08:42:44</p>
              </div>
              <div className="text-center">
                <p className="text-rusty-text-tertiary text-[13px] mb-1">Deposited Into Shop Today</p>
                <div className="flex items-center justify-center gap-1">
                  <img 
                    src="https://api.builder.io/api/v1/image/assets/TEMP/e91bd69ca78ae5d713905e77f3a7670fb8c5bae9?width=64" 
                    alt="Coins" 
                    className="w-8 h-5"
                  />
                </div>
              </div>
            </div>

            {/* Cases Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 max-w-[1040px] mx-auto px-4 lg:px-0">
              {/* Free Daily Case */}
              <CaseCard
                title="Free Daily Case"
                image="https://api.builder.io/api/v1/image/assets/TEMP/b686f5b961718fec88390fed50279eb9c8710028?width=250"
                badge="Read Banner Below"
                bgImage="https://api.builder.io/api/v1/image/assets/TEMP/d3c94e2b0bbcf5e290bb0b474c41b1c1fa94a2b2?width=373"
              />

              {/* Low Baller */}
              <CaseCard
                title="Low Baller"
                image="https://api.builder.io/api/v1/image/assets/TEMP/9af90eed7bf6dd57e88de9cff4af2abac1b497e7?width=249"
                deposit="50,000"
                bgImage="https://api.builder.io/api/v1/image/assets/TEMP/7ac5b6d6984b505bb05b1673846264ef41617a3f?width=373"
              />

              {/* VIP */}
              <CaseCard
                title="VIP"
                image="https://api.builder.io/api/v1/image/assets/TEMP/2c6774b8ba1517afb63954d71092f669b165fa45?width=249"
                deposit="150,000"
                bgImage="https://api.builder.io/api/v1/image/assets/TEMP/a7d5c0e3ba66821990a332e345ec706eadb93a51?width=373"
              />

              {/* High Roller */}
              <CaseCard
                title="High Roller"
                image="https://api.builder.io/api/v1/image/assets/TEMP/cc2e3e1cbe330e94d9fee0aecbabe53ad5a1e1d1?width=227"
                deposit="300,000"
                bgImage="https://api.builder.io/api/v1/image/assets/TEMP/a51dea45aa43c40db11c1161cdcbf2639313079f?width=373"
              />

              {/* Baller */}
              <CaseCard
                title="Baller"
                image="https://api.builder.io/api/v1/image/assets/TEMP/cf454a9c857bbdcdf958690da275df305fe2187f?width=203"
                deposit="1,000,000"
                bgImage="https://api.builder.io/api/v1/image/assets/TEMP/e5a4abb4f89bd072cc68b027b34914db64007f53?width=373"
              />
            </div>
          </div>

          {/* Discord Section */}
          <div 
            className="relative bg-cover bg-center rounded-lg p-5 md:p-6 mt-10"
            style={{ backgroundImage: "url('https://api.builder.io/api/v1/image/assets/TEMP/293e453635bde198a245f2a3cd106ebb5f755c6a?width=2080')" }}
          >
            <div className="max-w-md space-y-4">
              <h2 className="text-3xl md:text-[40px] font-oswald text-rusty-gold uppercase leading-tight">
                LINK DISCORD
              </h2>
              <p className="text-white text-lg leading-relaxed">
                In order to open up the daily free cases please{" "}
                <span className="text-rusty-gold underline">first</span> join our Discord server and{" "}
                <span className="text-rusty-gold underline">second</span> verify join.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

interface CaseCardProps {
  title: string;
  image: string;
  badge?: string;
  deposit?: string;
  bgImage: string;
}

function CaseCard({ title, image, badge, deposit, bgImage }: CaseCardProps) {
  return (
    <a
      href="#"
      className="relative bg-cover bg-center rounded-lg p-5 flex flex-col items-center gap-7 transition-all hover:scale-105 hover:shadow-xl min-h-[256px]"
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      <h3 className="text-white text-center text-base font-bold">{title}</h3>
      <img src={image} alt={title} className="w-[125px] h-24 object-contain" />
      <div className="w-full flex items-center justify-center gap-2 text-rusty-text-secondary text-sm">
        <svg className="w-[13px] h-4" viewBox="0 0 14 16" fill="none">
          <path d="M11.1302 7.00006V4.00003C11.1302 1.79498 9.18686 0 6.79688 0C4.40757 0 2.46358 1.79498 2.46358 4.00003V7.00006C1.26694 7.00006 0.296875 7.8956 0.296875 8.99994V13.9999C0.296875 15.1046 1.26694 16 2.46358 16H11.1302C12.3266 16 13.2969 15.1046 13.2969 13.9999V8.99994C13.2969 7.89557 12.3266 7.00006 11.1302 7.00006Z" fill="#2D3660"/>
        </svg>
        {badge ? (
          <span>{badge}</span>
        ) : deposit ? (
          <>
            <span>Deposit</span>
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/0ab7db3612bd91bd93e890ce578e9e644af10c36?width=64" 
              alt="" 
              className="w-8 h-5"
            />
            <span className="font-oswald">{deposit}</span>
          </>
        ) : null}
      </div>
    </a>
  );
}
