import React from 'react';
import messages from '../data/messages';

const Messaging = () => {
  return (
    <div className="gap-1 px-6 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col w-80">
        <div className="px-4 py-3">
          <label className="flex flex-col min-w-40 h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div
                className="text-[#ab9db9] flex border-none bg-[#302839] items-center justify-center pl-4 rounded-l-lg border-r-0"
                data-icon="MagnifyingGlass"
                data-size="24px"
                data-weight="regular"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                  <path
                    d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"
                  ></path>
                </svg>
              </div>
              <input
                placeholder="Search"
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#302839] focus:border-none h-full placeholder:text-[#ab9db9] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                defaultValue=""
              />
            </div>
          </label>
        </div>
        <div className="flex items-center gap-4 bg-[#141118] px-4 min-h-[72px] py-2">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-fit"
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA3C8TDn8YXdW_rqbOfCHn_TtQM82l3aNzX9Tx0UhDycs2pqTfT_lBcViF-RUNuadN4rVbUdaDo9pVSGuYq2MvBfZff7P7laPWFw4xzeui2bTYGXVwQo5sd205OawWY8fQ6yOkFi89P29FH2ZXaw0CPWPS7kXAiwasT_tz1iTX7xtuAhhbQAXLlPBGX6XmvLcIuvR3Beq4k72HZrc-4KXMbawvePVzF59uexidqT46Xy2Z3VLvLprgyUWMir2BpX9qdjio-r-ty-vmY")'}}
          ></div>
          <div className="flex flex-col justify-center">
            <p className="text-white text-base font-medium leading-normal line-clamp-1">Sophia Carter</p>
            <p className="text-[#ab9db9] text-sm font-normal leading-normal line-clamp-2">Photographer</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-[#141118] px-4 min-h-[72px] py-2">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-fit"
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBRk1qpaxKS-TW6CeOxdX4cr4E_DMBhziYCYUDg6EFZ5sQ4yPnuV5Amt3PgoZWxgTRIxX5lAAsSTrDkdbo6E_0bShv6eBHEcLaGSVu-g69QUWvIb_kTTiVa7UACU92KOYYodbunZH_Ti7anq1kSfN6hJondti5RhcX7bR7NHo5Dlr65ys4ngwffZtknfDsjNfSoSR7sOBvZo2bjcBJHlYU6Fv95zcbrFno1ycvIjX4N1AwNwca8LEkxnOqFZZtEJHUG75A0XQc5jqy8")'}}
          ></div>
          <div className="flex flex-col justify-center">
            <p className="text-white text-base font-medium leading-normal line-clamp-1">Ethan Bennett</p>
            <p className="text-[#ab9db9] text-sm font-normal leading-normal line-clamp-2">Illustrator</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-[#141118] px-4 min-h-[72px] py-2">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-fit"
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCj_jchXlDMTn2raTB5DiMHUP8hN1KzNvJ5hrT9wO33MiGZOlaYOAvoyr4KQgleacWBh69nDYHhkZDjRxWC81K88adfWsFSQtAgHCUyUv8Tg7XodvHP3l6TuEqytYHpcPYc_-m5_o1MRuBYz1c24B3Ka5kT2prHTY0XXcI39Xp1jbx1171soPIyXSfnVqxnyHIX_f6bPsLl8iop3IpI5oczA_rrcBn8yOaKaBbPN9Io_MjT5rugeM0g_CWp5XSbDg692ROMj78NOZl-")'}}
          ></div>
          <div className="flex flex-col justify-center">
            <p className="text-white text-base font-medium leading-normal line-clamp-1">Olivia Hayes</p>
            <p className="text-[#ab9db9] text-sm font-normal leading-normal line-clamp-2">Graphic Designer</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-[#141118] px-4 min-h-[72px] py-2">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-fit"
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC190F3L2DvmZQ87HUJIZ3IkOxeENZPIl6zQYGPIuWlxavg-201rj6Y7202OkHBzr23_bWpBqbiSPaBJuB7A5WjuqoUI2gHURECxSeBhZFgUsNdPgw_FKqgFlSO9ncqKUEdyaeEXWRpJov0qG7xNyF7fpJdhIWSjWDq5h32bSutWnOvD0f6hSih4Hp2OV-OqQuwanRW6by60vzqJsPcYMWJvwjNr8mU5ngqMe9oTHcRomk_LGR23R4cwkrDSuFX4qQUtE02hAb7XTcn")'}}
          ></div>
          <div className="flex flex-col justify-center">
            <p className="text-white text-base font-medium leading-normal line-clamp-1">Noah Thompson</p>
            <p className="text-[#ab9db9] text-sm font-normal leading-normal line-clamp-2">Animator</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-[#141118] px-4 min-h-[72px] py-2">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-fit"
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDPsvjXTic8uXNZO65uK_g-HpepKxRdtSOI7L-kiq5wLF7Jpb-47Xe4onyk_sdUwLqHN7i37LQS7BhPLPdmQJOuqoiMIzh_2XLUIu8DpM9URrdMi3MC_Zeq6mJOCXdYCAl71yjp0SwI5SPrsjVllJC6B-1iTK0No4_Q-IJUhrqMlFD5GRDyow1MIGyfa6aEjQPD5Pd-O6PdHXvQuFUBP9xvukgr9Rf_swq4lDFMKPWCSogYy9Ya-YRhV4klaaaxR4oLHCLIi7OxIHLY")'}}
          ></div>
          <div className="flex flex-col justify-center">
            <p className="text-white text-base font-medium leading-normal line-clamp-1">Ava Mitchell</p>
            <p className="text-[#ab9db9] text-sm font-normal leading-normal line-clamp-2">UI/UX Designer</p>
          </div>
        </div>
      </div>
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-wrap justify-between gap-3 p-4"><p className="text-white tracking-light text-[32px] font-bold leading-tight min-w-72">Messaging</p></div>
        {messages.map((message) => (
          <div key={message.id} className={`flex items-end gap-3 p-4 ${message.isYou ? 'justify-end' : ''}`}>
            {!message.isYou && (
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 shrink-0"
                style={{backgroundImage: `url("${message.avatar}")`}}
              ></div>
            )}
            <div className={`flex flex-1 flex-col gap-1 ${message.isYou ? 'items-end' : 'items-start'}`}>
              <p className="text-[#ab9db9] text-[13px] font-normal leading-normal max-w-[360px]">{message.author}</p>
              <p className={`text-base font-normal leading-normal flex max-w-[360px] rounded-lg px-4 py-3 ${message.isYou ? 'bg-[#8d2bee] text-white' : 'bg-[#302839] text-white'}`}>
                {message.message}
              </p>
            </div>
            {message.isYou && (
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 shrink-0"
                style={{backgroundImage: `url("${message.avatar}")`}}
              ></div>
            )}
          </div>
        ))}
        <div className="flex items-center px-4 py-3 gap-3 @container">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 shrink-0"
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCrW6XtOoxDatGoww3FN43KNkS15AdfTxGry__QdUkI3_UUO7M-DYpOTJeRh5HOzcB6E2FNdnDLjaWlWhDGtIU_6lYEL7sGE-PiLrKgMcBpajvzaFI7UQR8WObIPQRO-EGPW7Y9q5Vmv48hAyJqOvsiOKh8lV8lBBpjvspBgKjq4SOUZjNSdzM2ZRJckTm_2bkI38UsAlwB8iQVkOK3YpRbodbDGNXDis2KI3wVGCI0JB8_4FKTG04-eW42Awep5yUzDOeVSjrscDZT")'}}
          ></div>
          <label className="flex flex-col min-w-40 h-12 flex-1">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <input
                placeholder="Write a message..."
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#302839] focus:border-none h-full placeholder:text-[#ab9db9] px-4 rounded-r-none border-r-0 pr-2 text-base font-normal leading-normal"
                defaultValue=""
              />
              <div className="flex border-none bg-[#302839] items-center justify-center pr-4 rounded-r-lg border-l-0 !pr-2">
                <div className="flex items-center gap-4 justify-end">
                  <div className="flex items-center gap-1">
                    <button className="flex items-center justify-center p-1.5">
                      <div className="text-[#ab9db9]" data-icon="Image" data-size="20px" data-weight="regular">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
                          <path
                            d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20,27.37,27.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z"
                          ></path>
                        </svg>
                      </div>
                    </button>
                    <button className="flex items-center justify-center p-1.5">
                      <div className="text-[#ab9db9]" data-icon="Smiley" data-size="20px" data-weight="regular">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
                          <path
                            d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,176,108Zm-1.07,48c-10.29,17.79-27.4,28-46.93,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.07-20a8,8,0,0,1,13.86,8Z"
                          ></path>
                        </svg>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Messaging;
