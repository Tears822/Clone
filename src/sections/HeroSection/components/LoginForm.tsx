export const LoginForm = () => {
    return (
      <div className="relative bg-black/70 bottom-[-15px] shadow-[rgba(1,1,1,0.3)_0px_0px_15px_0px] box-border caret-transparent hidden float-left h-full min-h-0 min-w-0 w-[350px] m-auto p-5 md:block md:min-h-[auto] md:min-w-[auto] md:ml-[45%] md:mr-0 md:mt-0 md:mb-[30px]">
        <div className="text-white box-border caret-transparent text-center">
          <h1 className="font-bold box-border caret-transparent tracking-[3.2px] leading-[17.6px] uppercase mt-5">
            Seltene Erkrankungen
          </h1>
          <p className="text-[33px] font-bold box-border caret-transparent leading-[47.1429px] uppercase mb-[3px]">
            Symptomsuche
          </p>
          <p className="text-[13px] box-border caret-transparent leading-[18.5714px]">
            Eine Unterstützung zur Eingrenzung{" "}
            <br className="box-border caret-transparent" />
            möglicher Verdachtsdiagnosen
          </p>
        </div>
        <form name="frmLogin" className="box-border caret-transparent">
          <input
            type="hidden"
            name="method"
            className="bg-transparent box-border caret-transparent hidden text-start p-0"
          />
          <div className="box-border caret-transparent mt-2.5">
            <div className="box-border caret-transparent hidden">
              <label className="box-border caret-transparent inline-block max-w-full mb-[5px]">
                Benutzername / E-Mail
              </label>
            </div>
            <input
              type="text"
              name="Loginname"
              value=""
              placeholder="Benutzername / E-Mail"
              className="box-border caret-transparent text-start w-full border border-amber-600 px-2.5 py-[5px] border-solid"
            />
          </div>
          <div className="box-border caret-transparent mt-2.5">
            <div className="box-border caret-transparent hidden">
              <label className="box-border caret-transparent inline-block max-w-full mb-[5px]">
                Kennwort
              </label>
            </div>
            <input
              type="password"
              name="LoginPassword"
              value=""
              placeholder="Kennwort"
              className="box-border caret-transparent text-start w-full border border-amber-600 px-2.5 py-[5px] border-solid"
            />
          </div>
          <div className="box-border caret-transparent mt-2.5">
            <input
              type="checkbox"
              name="immutable"
              value="true"
              className="bg-transparent box-border caret-transparent block float-left leading-[normal] text-start mt-1 p-0"
            />
            <div className="box-border caret-transparent">
              <label className="text-stone-300 box-border caret-transparent inline-block max-w-full ml-[5px] mb-[5px]">
                Eingeloggt bleiben
              </label>
            </div>
          </div>
          <div className="box-border caret-transparent">
            <input
              type="hidden"
              name="communityWelcomePage"
              value="/suche"
              className="bg-transparent box-border caret-transparent hidden text-start p-0"
            />
            <input
              type="hidden"
              name="communityLoginAlertPage"
              value="/login/login.html"
              className="bg-transparent box-border caret-transparent hidden text-start p-0"
            />
            <input
              type="hidden"
              name="requestURI"
              value="/home/home.html"
              className="bg-transparent box-border caret-transparent hidden text-start p-0"
            />
          </div>
          <div className="box-border caret-transparent">
            <div className="box-border caret-transparent float-right">
              <input
                type="submit"
                name="nl_submit"
                value="Login"
                className="text-white bg-amber-600 box-border caret-transparent text-center text-nowrap mt-[15px] px-[30px] py-[5px]"
              />
            </div>
            <div className="absolute text-xs box-border caret-transparent leading-[17.1429px] top-[265px]">
              <a
                href="#"
                className="text-amber-600 text-[13px] box-border caret-transparent leading-[18.5714px]"
              >
                Kennwort vergessen
              </a>
            </div>
            <div className="text-[13px] box-border caret-transparent float-left leading-[18.5714px] mt-7">
              <div className="text-amber-600 box-border caret-transparent float-right">
                <a
                  href="/login"
                  className="text-[17px] box-border caret-transparent leading-[24.2857px]"
                >
                  <p className="box-border caret-transparent mb-2.5">
                     | DocCheck{" "}
                  </p>
                </a>
              </div>
              <a
                href="#"
                className="text-amber-600 text-[17px] box-border caret-transparent leading-[24.2857px]"
              >
                Registrieren
              </a>
            </div>
          </div>
        </form>
      </div>
    );
  };
  