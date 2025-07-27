
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";

function EventPreview() {
  const { t }: { t: (key: string) => string } = useTranslation();
  const navigate = useNavigate();
  const { token = '' } = useParams();

  const loginorsignin = (type: string) => {
    const eventUrl = `/share/${token}`;
    localStorage.setItem('eventSharedUrl', eventUrl);
    if (type === "signup") {
      navigate('/register')
    }
    else {
      navigate('/login')
    }
  }


  return <>
    <div className="flex flex-col items-center space-y-4 p-4">

      <p>{t('EventPreview.menu')}</p>

      <h2 className="text-xl font-semibold text-center">
        {t('EventPreview.seaMenu')}
      </h2>

      <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 border border-gray-200 blur">
        <div className="flex flex-wrap justify-center gap-6">
          <div className="w-full md:w-[320px] rounded-2xl p-5 shadow-md border border-gray-200 bg-white transition hover:shadow-lg">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4 border-b pb-2">מנה עיקרית</h2>

            <div className="space-y-3">
              <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50">
                <span className="text-base font-medium text-gray-800">ארוחה חלבית</span>
                <p className="text-sm text-gray-500 mt-1">אלרגיות</p>

                <div className="mt-2 flex flex-wrap justify-center gap-1">
                  <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                    תג
                  </span>
                  <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                    נוסף
                  </span>
                </div>
              </div>

              <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 font-semibold text-gray-700">
                <p>לזניה</p>
                <p>תפוח אדמה מוקרם</p>
                <p>פסטה מוקרמת</p>
                <p>לחמניות שום</p>
                <p>מצפים לראות אתכם לארוחה כיפית עם אוכל טעים ואווירה נעימה</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center space-y-4">
        <button
          className="bg-[#2c2f36] p-4 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded"
          onClick={() => loginorsignin("signin")}
        >
          {t('EventPreview.signin')}
        </button>
        <button
          className="bg-[#2c2f36] p-4 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded"
          onClick={() => loginorsignin("signup")}
        >
          {t('EventPreview.signup')}
        </button>
      </div>



      {/* <div className="flex space-x-6">
    <button className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded" onClick={()=>loginorsingin("singin")}>
      {t('EventPreview.singin')}
    </button>
    <button className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded" onClick={()=>loginorsingin("login")}>
      {t('EventPreview.login')}
    </button>
  </div> */}
    </div>

  </>
}
export default EventPreview