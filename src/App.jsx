import { useState } from 'react'
import './App.css'

const Icon = ({ name, size = 20 }) => {
  const paths = {
    drop: <><path d="M12 2S5.5 9.2 5.5 14.6a6.5 6.5 0 0 0 13 0C18.5 9.2 12 2 12 2Z"/><path d="M9.2 16.2c.7 1.2 1.7 1.8 3 1.8"/></>,
    pulse: <><path d="M3 12h4l2-5 4 10 2-5h6"/></>,
    shield: <><path d="M12 3 5 6v5c0 4.8 2.9 8 7 10 4.1-2 7-5.2 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></>,
    download: <><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></>,
    sensor: <><circle cx="12" cy="12" r="3"/><path d="M6.5 6.5a8 8 0 0 0 0 11"/><path d="M17.5 6.5a8 8 0 0 1 0 11"/><path d="M3.5 3.5a12 12 0 0 0 0 17"/><path d="M20.5 3.5a12 12 0 0 1 0 17"/></>,
    arrow: <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const hourly = [0,0,0,0,0,0,0.2,0.8,1.4,0.6,0.1,0.1,0.9,0.2,0.1,0.3,1.1,1.8,1.2,0.4,0.1,0,0,0]

function App() {
  const [leakRate, setLeakRate] = useState(1.2)
  const dailyWaste = leakRate * 24
  const monthlyWaste = dailyWaste * 30

  return (
    <div className="site-shell">
      <header className="nav">
        <a className="brand" href="#top" aria-label="ذاكرة الماء">
          <span className="brand-mark"><Icon name="drop" size={22}/></span>
          <span>ذاكرة الماء</span>
        </a>
        <nav aria-label="التنقل الرئيسي">
          <a href="#problem">المشكلة</a>
          <a href="#method">المنهجية</a>
          <a href="#results">النتائج</a>
          <a href="#downloads">التنزيلات</a>
        </nav>
        <a className="nav-cta" href="#downloads">استكشف المشروع <Icon name="arrow" size={17}/></a>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span></span> مشروع بحثي — نموذج تجريبي</div>
            <h1>اكتشف التسريب<br/><em>قبل أن تصبح الفاتورة المفاجأة.</em></h1>
            <p>نظام ذكي يتعلّم نمط تدفق الماء ويكشف الهدر الخفي من نقطة قياس واحدة، ليحمي المبنى والموارد.</p>
            <div className="hero-actions">
              <a className="primary-btn" href="#method">كيف يعمل؟ <Icon name="arrow" size={18}/></a>
              <a className="text-btn" href="#downloads"><Icon name="download" size={18}/> تحميل النماذج</a>
            </div>
          </div>

          <div className="hero-visual" aria-label="رسم توضيحي لنظام كشف التسرب">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="sensor-card">
              <div className="sensor-head">
                <span>حالة الشبكة</span>
                <span className="live"><i></i> نشط</span>
              </div>
              <div className="gauge">
                <div className="gauge-ring">
                  <div className="gauge-value"><strong>1.2</strong><span>لتر / ساعة</span></div>
                </div>
              </div>
              <div className="flow-row">
                <span>التدفق الأدنى اليومي</span>
                <strong>مستقر</strong>
              </div>
            </div>
            <div className="pipe pipe-left"><span></span></div>
            <div className="pipe pipe-right"><span></span></div>
          </div>
        </section>

        <section className="metrics" aria-label="إحصاءات المشروع">
          <div><strong>24</strong><span>ساعة تحليل مستمر</span></div>
          <div><strong>1.2</strong><span>لتر/ساعة أقل تدفق مكتشف</span></div>
          <div><strong>نقطة واحدة</strong><span>مستشعر على الأنبوب الرئيسي</span></div>
          <div><strong>ذكاء اصطناعي</strong><span>تمييز الاستهلاك عن الهدر</span></div>
        </section>

        <section className="problem-section" id="problem">
          <div className="section-heading">
            <div className="eyebrow"><span></span> المشكلة</div>
            <h2>الهدر الذي لا يُرى<br/>يستمر في التحصيل.</h2>
          </div>
          <div className="problem-grid">
            <article>
              <span className="feature-icon"><Icon name="drop"/></span>
              <h3>تدفق مستمر خفي</h3>
              <p>سيفون متسرب أو صنبور تالف قد يهدر الماء لساعات دون علامات واضحة.</p>
            </article>
            <article>
              <span className="feature-icon"><Icon name="pulse"/></span>
              <h3>تحليل نمط الاستهلاك</h3>
              <p>يتعلم النظام سلوك المبنى ويقارن التدفقات في فترات الاستخدام والهدوء.</p>
            </article>
            <article>
              <span className="feature-icon"><Icon name="shield"/></span>
              <h3>إنذار مبكر موثوق</h3>
              <p>يقلل النموذج من الإنذارات الكاذبة بالاعتماد على الاستقرار عبر مدار 24 ساعة.</p>
            </article>
          </div>
        </section>

        <section className="method-section" id="method">
          <div className="method-copy">
            <div className="eyebrow"><span></span> المنهجية</div>
            <h2>من تدفق واحد إلى قرار ذكي.</h2>
            <div className="steps">
              <div><b>01</b><div><h3>قياس التدفق</h3><p>تجميع قراءات المستشعر على الأنبوب الرئيسي.</p></div></div>
              <div><b>02</b><div><h3>بناء نمط يومي</h3><p>تحليل أدنى تدفق في كل ساعة على مدى 24 ساعة.</p></div></div>
              <div><b>03</b><div><h3>التصنيف والتقدير</h3><p>التمييز بين الاستخدام الطبيعي والتسريب وحساب الهدر اليومي والشهري.</p></div></div>
            </div>
          </div>
          <div className="chart-card">
            <div className="chart-head"><div><span>محاكاة تدفق الماء</span><strong>اليوم الكامل</strong></div><span className="legend"><i></i> تدفق</span></div>
            <div className="chart">
              <div className="y-labels"><span>2 L/h</span><span>1 L/h</span><span>0</span></div>
              <div className="bars">
                {hourly.map((value, index) => <i key={index} style={{height: `${value * 42 + 3}%`}} className={value >= 1.2 ? 'alert' : ''}></i>)}
              </div>
            </div>
            <div className="x-labels"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
          </div>
        </section>

        <section className="results-section" id="results">
          <div className="section-heading">
            <div className="eyebrow"><span></span> النتائج الأولية</div>
            <h2>تمييز واضح.<br/>واكتشاف مبكر.</h2>
          </div>
          <div className="results-grid">
            <div className="result-card">
              <span>الاستهلاك الطبيعي</span>
              <strong>صفر هدر</strong>
              <p>عاد التدفق إلى الصفر بين الاستخدامات دون تصنيف كتسريب.</p>
            </div>
            <div className="result-card result-alert">
              <span>التسريب المكتشف</span>
              <strong>1.2+ لتر/ساعة</strong>
              <p>بدأ النموذج في كشف التسريبات حتى أحجامها الصغيرة نسبيًا.</p>
            </div>
            <div className="leak-calculator">
              <div className="calc-head"><span>حاسبة تقدير الهدر</span><Icon name="drop" size={18}/></div>
              <label htmlFor="leak">معدل التسريب المتوقع</label>
              <input id="leak" type="range" min="1.2" max="10" step="0.1" value={leakRate} onChange={(event) => setLeakRate(Number(event.target.value))}/>
              <div className="calc-values">
                <div><span>يوميًا</span><strong>{dailyWaste.toFixed(1)} لتر</strong></div>
                <div><span>شهريًا</span><strong>{monthlyWaste.toFixed(0)} لتر</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="downloads-section" id="downloads">
          <div className="download-copy">
            <div className="eyebrow"><span></span> الموارد</div>
            <h2>حمّل وراجع نتائج المحاكاة.</h2>
            <p>مخرجات مختارة لدعم الاطلاع العلمي والتجربة المبنية على بيانات تدفق يوم كامل.</p>
          </div>
          <div className="download-list">
            <a href="/downloads/simulation-data.csv" download>
              <span className="file-icon">CSV</span>
              <div><strong>بيانات المحاكاة</strong><span>قراءات تدفق لكل ساعة</span></div>
              <Icon name="download" size={20}/>
            </a>
            <a href="/downloads/project-summary.txt" download>
              <span className="file-icon">TXT</span>
              <div><strong>ملخص المشروع</strong><span>الفرضية والمنهج والنتائج</span></div>
              <Icon name="download" size={20}/>
            </a>
          </div>
        </section>

        <section className="next-section">
          <div>
            <div className="eyebrow light"><span></span> الخطوة التالية</div>
            <h2>اختبار الجهاز على شبكة أنابيب حقيقية.</h2>
          </div>
          <p>التحقق بقياسات فعلية هو المرحلة الحاسمة لتأكيد الدقة ومدى ثبات النموذج في البيئات المختلفة.</p>
          <a href="#downloads" className="primary-btn">اطلع على الموارد <Icon name="arrow" size={18}/></a>
        </section>
      </main>

      <footer>
        <a className="brand" href="#top"><span className="brand-mark"><Icon name="drop" size={20}/></span><span>ذاكرة الماء</span></a>
        <p>مشروع للمياه الذكية والاستدامة.</p>
        <a href="#top">العودة للأعلى ↑</a>
      </footer>
    </div>
  )
}

export default App
