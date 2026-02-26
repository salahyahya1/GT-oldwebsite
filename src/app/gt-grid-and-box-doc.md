## شرح كامل لكود الخلفيات (Grid + Box) والـ Layout

> ملاحظة مهمة  
> هذا الملف مكتوب عشان يكون **مرجع تعليمي** ليك، مش لازم تحفظه، الفكرة إنك تقدر ترجعله في أي وقت وتفهم الكود من غير ما تسألني تاني.

المشروع مبني حوالين ٣ أجزاء رئيسية:

- **`GtGridBackground`**: شبكة 2D مسطحة (الخلفية الأصلية).
- **`GtPerspectiveBox`**: نفس الـ style لكن جوة صندوق/غرفة 3D.
- **`Layout`**: الـ shell اللي بيحط الكومبوننتس دي جوة صفحة واحدة.

تحت كل جزء هشرح:

1. فكرة الجزء.
2. إزاي الكومبوننت الـ Angular بيتعامل مع الـ Web Worker.
3. إزاي الـ Worker نفسه بيرسم (canvas + tracers + performance).

---

## 1) `GtGridBackground` (كومبوننت أنجولار)

الملف: `src/app/shared/gt-grid-background/gt-grid-background.ts`

### الفكرة العامة

- الكومبوننت ده **رفيع جداً**: وظيفته تقريباً إنه:
  - ياخد الإعدادات من الـ Inputs.
  - يبعتهـا لـ **Web Worker**.
  - يدي للـ Worker الـ canvas عن طريق `OffscreenCanvas`.
  - يراقب الـ resize + الـ visibility ويبعت أوامر `pause/resume/hide/show`.

### شرح الكود سطر بسطر (مع تجميع الأسطر اللي نفس الفكرة)

- `import { ... } from '@angular/core';`  
  استيراد الـ decorators والـ types الأساسية (`Component`, `Input`, lifecycle hooks, `ElementRef`, إلخ).

- `import { isPlatformBrowser } from '@angular/common';`  
  نستخدمه عشان نتاكد إننا في الـ browser مش في الـ server (SSR safety).

- `export type TracerMode = 'lines' | 'snake' | 'random-walk' | 'perimeter';`  
  نوع مخصص يحدد أنماط حركة الـ tracer في الـ worker.

- الدالة `toNumArray`:
  - الهدف: تسمح نقرأ قيم زي `"[]"` أو `"[10,20]"` من الـ JSON / translate ونحوّلها فعلياً لـ `number[]`.
  - لو القيمة أصلاً `number[]` ترجعها زي ما هي.
  - لو string يحاول يعمل `JSON.parse`.
  - لو حصل error يرجّع array فاضية عشان مفيش crash.

- `@Component({...})`  
  تعريف الكومبوننت:
  - `selector: 'app-gt-grid-background'`
  - `standalone: true` → مش محتاج module.
  - `templateUrl`, `styleUrl` → ربط ملف الـ HTML/CSS.

- `export class GtGridBackground implements AfterViewInit, OnChanges, OnDestroy { ... }`  
  الكلاس الرئيسي، بينفّذ ٣ lifecycle hooks:
  - **`ngAfterViewInit`**: بعد ما الـ template يترندر ويبقى عندنا reference للـ canvas.
  - **`ngOnChanges`**: أي Input يتغير → نبعت config جديد للـ worker.
  - **`ngOnDestroy`**: ننضّف كل حاجة (worker + observers + listeners).

### الـ ViewChild

- `@ViewChild('bgCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;`  
  يمسك الـ `<canvas #bgCanvas>` من الـ template عشان نقدر ننقلّه للـ worker.

### الـ Inputs (الإعدادات)

كل مجموعة Inputs متقسمة ب comments:

- **Grid**:
  - `majorCols`، `minorPerMajor`: عدد الأعمدة الكبيرة (المربعات الرئيسية) وعدد المربعات الصغيرة جوا كل واحدة.

- **Lines**:
  - `thinLineWidth`, `majorLineWidth`, `thinOpacity`, `majorOpacity`: سماكة وشفافية الخطوط العادية والـ major.

- **Colors & Glow & Vignette**:
  - `backgroundColor`, `lineColor`.
  - `glowBlur`: قوة الجلو حوالي الـ major lines.
  - `vignetteStrength`: تغميق الأطراف.

- **Crosses**:
  - `crossEnabled`, `crossEveryX/Y`, `crossSize`, `crossLineWidth`, `crossOpacity`.

- **Tracer (global)**:
  - `tracerEnabled`, `tracerMode`, `tracerSpeed`, `tracerThickness`, `tracerGlowBlur`, `tracerOpacity`, `tracerTailLength`.

- **Per-line arrays**:
  - `colTracerSpeeds`, `rowTracerSpeeds`, `...Delays`, `...Directions`  
    كلها داخلة بـ `transform: toNumArray` عشان نقدر نمرّرها من الـ JSON على شكل string.

- **Random multi-tracer params**:
  - `tracersPerLine`, `tracerRandomize`, `tracerMinSpeed`, `tracerMaxSpeed`,  
    `tracerMinTailRatio`, `tracerMaxTailRatio`, `tracerFullLine`.

- **`maxDpr`**:
  - يحدد أقصى device pixel ratio للـ canvas.  
  - `1` = أوضح من غير ما نحرق GPU (بدل 2x بيتضرب الـ memory في 4).

### الـ Internals (fields الخاصة بالكومبوننت)

- `platformId = inject(PLATFORM_ID)`  
  عشان نعرف إحنا على الـ browser ولا على الـ server.

- `hostRef = inject(ElementRef<HTMLElement>)`  
  نمسك العنصر الـ host (الـ `<app-gt-grid-background>` نفسه) عشان نعرف أبعاده.

- `worker?: Worker`  
  ريفرنس للـ web worker اللي فيه كله الـ drawing.

- `resizeObs?: ResizeObserver;`  
  يراقب حجم الكومبوننت ويتابع مع الـ worker.

- `intersectionObs?: IntersectionObserver;`  
  يشوف الكومبوننت ظاهر في الـ viewport ولا لأ (لإيقاف/تشغيل الأنيميشن).

- `workerReady = false;`  
  فلاج بسيط نتاكد إن الـ worker عمل init قبل ما نبعت له config.

- `onVisibilityChange = () => {...}`  
  لما الـ tab يتقفل أو يروح background، نبعت للـ worker **`hide`** أو **`show`** عشان يوقف/يكمل الأنيميشن ويوفر موارد.

### Lifecycle: `ngAfterViewInit`

1. **SSR guard**:  
   `if (!isPlatformBrowser(this.platformId)) return;`

2. نجيب الـ canvas الحقيقي:  
   `const canvas = this.canvasRef.nativeElement;`

3. نحوله لـ `OffscreenCanvas`:  
   `const offscreen = canvas.transferControlToOffscreen();`

4. ننشئ الـ Worker:

   ```ts
   this.worker = new Worker(
     new URL('./gt-grid-background.worker', import.meta.url),
     { type: 'module' },
   );
   ```

5. نحترم **prefers-reduced-motion**:
   - لو المستخدم مفعّل reduce motion، نطفي الـ tracer قبل ما نبعته للـ worker.

6. نقرأ حجم الكومبوننت:
   - `const r = this.hostRef.nativeElement.getBoundingClientRect();`

7. نبعث رسالة `init` للـ worker:

   - `type: 'init'`
   - `canvas: offscreen` (مع transfer في list التانية).
   - `config: {...}` من `getConfig()`.
   - `W`,`H`,`dpr`.

8. بعد كده:
   - `workerReady = true;`
   - `setupResize()` → تفعيل `ResizeObserver`.
   - `setupVisibility()` → تفعيل `IntersectionObserver`.
   - إضافة listener للـ `document.visibilitychange`.

### `ngOnChanges`

- أي تغيير على أي `@Input` بعد ما الـ worker اشتغل:
  - `if (!this.workerReady) return;`
  - `this.worker.postMessage({ type: 'config', config: this.getConfig() });`
  - يعني الـ worker دايماً معاه نسخة محدثة من كل الإعدادات.

### `ngOnDestroy`

- لو مش على الـ browser → رجّع على طول.
- غير كده:
  - `worker.terminate()` → يوقف الـ thread.
  - `resizeObs.disconnect()` + `intersectionObs.disconnect()`.
  - remove `visibilitychange` listener.

### `setupResize`

- بينشئ `ResizeObserver`.
- كل ما الكومبوننت يتغير حجمه:
  - يقرأ `getBoundingClientRect()`.
  - يبعت `type: 'resize'` للـ worker مع `W`, `H`, `dpr`.

### `setupVisibility`

- `IntersectionObserver` بيشوف لو العنصر داخل أو خارج الـ viewport.
- لو داخل → `resume`. لو خارج → `pause`.

### `getConfig`

- يرجّع object فيه **كل الإعدادات** اللي محتاجها الـ worker.
- السبب إننا نبعث نسخة كاملة بدل ما نبعث فرق بسيط:
  - الكود أبسط.
  - أسهل في الـ debug.

---

## 2) `gt-grid-background.worker.ts` (الـ Web Worker للـ Grid)

الملف: `src/app/shared/gt-grid-background/gt-grid-background.worker.ts`

### الفكرة العامة

- ده اللي فعلياً بيرسم كل حاجة على الـ canvas:
  - بيوزع أبعاد الـ grid.
  - يرسم خطوط الـ grid (thin + major).
  - يرسم الـ crosses.
  - يحسب مسارات الـ tracers.
  - يشغّل loop بـ **fixed timestep (20 FPS)** عشان الأداء.
  - يستخدم **static layer** للكلام اللي مش بيتغير، ويفصلها عن الـ tracers اللي بتتحرك.

### Helpers + Types

- `rnd`, `snap`, `pick`, `parseHex`:
  - `rnd` → random بين min/max.
  - `snap` → يسنتر الخطوط على نص-pixel (`0.5`) عشان تبقى sharp.
  - `pick` → ياخد قيمة من array حسب index أو fallback.
  - `parseHex` → يحوّل لون hex لـ (R,G,B).

- `interface Cfg`  
  نفس الإعدادات اللي جاية من Angular، لكن مجمّعة في object واحد.

### الـ State

- `canvas`, `ctx`, `W`, `H`, `dpr`:
  - ريفرنس للـ OffscreenCanvas + الـ context + المقاسات.

- `majorW`, `majorH`, `minorW`, `minorH`, `numMajorRows`, `numMinorCols`, `numMinorRows`:
  - أبعاد المربعات الكبيرة والصغيرة وعددها.

- `lcR`, `lcG`, `lcB`:
  - اللون الأساسي للخطوط بعد parsing.

- `globalTime`, `lastTime`, `accumulator`, `FRAME_DT = 1/20`:
  - نظام **fixed timestep**:
    - بنجمع الوقت الحقيقي في `accumulator`.
    - كل ما يعدي `FRAME_DT` (يعني 1/20 ثانية = 50ms) ننفّذ draw مرّة.

- `pausedByIntersection`, `pausedByVisibility`, `isRunning()`:
  - لو أي واحد true → الـ loop بيقف.

- `staticCanvas`, `staticDirty`, `vignetteGrad`:
  - Canvas تاني نحط فيه الخلفية الثابتة.
  - لو المقاس أو الإعدادات اتغيرت → `staticDirty = true` وتتعمل من جديد.

- `colInstances`, `rowInstances`:
  - 2D arrays فيها كل الـ **TracerInstance** لكل خط رأسي أو أفقي.

- مسارات أخرى للـ `snake`, `perimeter`, `random-walk` (مش هنعيدها بالتفصيل، نفس فكرة tracer واحد على path).

### Message handler

- `type: 'init'`:
  - يمسك الـ canvas + context.
  - يدمج `cfg` مع `e.data.config`.
  - ينادي `applyConfig()`, `handleResize(...)`, `initTracer()`, ثم `startLoop()`.

- `type: 'resize'`:
  - يعيد حساب الأبعاد (`handleResize`) ثم `onResizeUpdateTracers`.

- `type: 'config'`:
  - يحدّث `cfg`, يعيد الـ static layer, وينادي `initTracer()`.

- `pause/resume/hide/show`:
  - تتحكم في الـ flags + توقيف/تشغيل الـ RAF loop.

### `handleResize`

- يحدد:
  - `W`, `H` من القيم الجديدة، مع حد أدنى `1`.
  - `dpr` = min بين dpr الحقيقي (`newDpr`) و `cfg.maxDpr` (لو >0).
  - `majorW = W / cfg.majorCols`, و **`majorH = majorW`** عشان نخلي المربعات مربعات حقيقية.
  - `minorW = majorW / minorPerMajor`, و `minorH = minorW`.
  - `numMajorRows = ceil(H / majorH)` → نكمّل تحت بمربعات إضافية لو محتاج.
  - `numMinorCols`, `numMinorRows` بناءً على الأعداد دي.
  - يحدّث حجم الـ canvas (`canvas.width/height = W*dpr`).
  - يضبط الـ transform (`setTransform(dpr, 0, 0, dpr, 0, 0)`).
  - يعلّم إن الـ static layer لازم تتعاد (`staticDirty=true`, `staticCanvas=null`, `vignetteGrad=null`).

### Tracer init (`initLineTracers`, `spawnInstances`, إلخ)

- في وضع `lines`:
  - لكل عمود major + لكل صف major:
    - نجهز `tracersPerLine` instaces عن طريق `spawnInstances`.

- `spawnInstances`:
  - لو `tracerRandomize=true`:
    - random speed, direction, delay, tailLength, alpha.
  - لو false:
    - يعتمد على arrays اللي جاية من Angular (speeds/delays/directions).
  - `headPos` بيبدأ خارج الشاشة ويرجع يدخل ويمشي لحد ما يخرج تاني.

### Static layer (`buildStaticLayer`, `drawGrid`, `drawCrosses`)

- `buildStaticLayer`:
  - ينشئ `staticCanvas` بنفس المقاس.
  - يملأ الخلفية بلون `backgroundColor`.
  - ينادي `drawGrid` و `drawCrosses`.

- `drawGrid`:
  - يرسم أولاً **الخطوط الرفيعة**:
    - كل خطوط minor (ما عدا اللي على حدود major).
  - بعدين **الخطوط الكبيرة**:
    - الأعمدة والصفوف الرئيسية.
  - يضيف glow عن طريق `shadowBlur` على الـ major فقط.

- `drawCrosses`:
  - يرسم علامة `+` في كل نقطة Major حسب `crossEveryX/Y`.
  - يستخدم shadow/glow خفيف عشان يتماشى مع الخطوط.

### Main draw (`draw`)

- لو static لسه dirty → يعيد بنائها.
- يمسح الـ canvas.
- يرسم الـ staticCanvas على الـ ctx الرئيسي.
- لو `tracerEnabled`:
  - حسب `tracerMode`:
    - `lines`: يحدّث ويـرسم `colInstances` و `rowInstances`.
    - أو الأنماط الأخرى.
- في الآخر يرسم الـ `vignette` (radial gradient يغّمم الأطراف).

### خطوط الـ tracer (جسم + رأس)

- `drawVBody`, `drawHBody`:
  - ترسم جسم الـ tracer كـ مستطيل متدرّج (gradient) من tail لـ head.

- `drawVHead`, `drawHHead`:
  - ترسم الرأس بس، باستخدام ستروك عادي، لكن مع ٢ pass:
    - pass أول سميك وشفاف (الهالة).
    - pass تاني رفيع وواضح (الرأس نفسها).
  - بدون استخدام `ctx.filter`, عشان نتفادى fallback على CPU في Chrome.

---

## 3) `GtPerspectiveBox` (كومبوننت أنجولار)

الملف: `src/app/shared/gt-perspective-box/gt-perspective-box.ts`

### الفكرة

- نفس pattern الكومبوننت الأول:
  - Angular component رفيع.
  - OffscreenCanvas + Web Worker.
  - لكنه بيرسم **غرفة 3D perspective** بدل grid مسطحة.
  - كل الوجهات (floor, ceil, left, right, back) هي عبارة عن lines converging على vanishing point.

### Inputs

- **Back wall**:
  - `cols`, `rows`: شبكة المربعات الخلفية.

- **Faces المستقلة**:
  - `floorCols`, `floorDepth`, `ceilCols`, `ceilDepth`, `leftRows`, `leftDepth`, `rightRows`, `rightDepth`  
  - كل وجه وكأنه grid لوحده (زي ما طلبت).

- **Visibility**:
  - `showFloor`, `showCeil`, `showLeft`, `showRight`, `showBack`.

- **Perspective**:
  - `depthDivs` (احتياطي – حالياً معظم الحسابات مبنية على auto depth).
  - `backRatio` → نسبة عرض الحائط الخلفي من عرض الشاشة.
  - `vpXRatio`, `vpYRatio` → مكان الـ vanishing point كنسبة.

- باقي المدخلات تقريباً نفس `GtGridBackground`:
  - Lines, colors, glow, vignette, crosses, tracer config, `maxDpr`.

### Lifecycle / Worker integration

- بالضبط نفس اللي قلناه في الكومبوننت الأول:
  - `ngAfterViewInit`:
    - يحوّل الـ canvas لـ OffscreenCanvas.
    - ينشئ الـ worker (`gt-perspective-box.worker`).
    - يبعت `init` برسالة فيها config + canvas + المقاسات.
    - يشغل `ResizeObserver` + `IntersectionObserver` + `visibilitychange`.

- `ngOnChanges`: يبعت `config` جديد.
- `ngOnDestroy`: ي terminate الـ worker وي disconnect كل حاجة.

---

## 4) `gt-perspective-box.worker.ts` (الـ Worker الخاص بالـ Box)

### الفكرة

- بيحوّل:
  - إعدادات الـ box (cols, rows, depths, ratios).
  - حجم الشاشة (W,H).
  - لمجموعة **Segments** (خطوط straight) لكل وجه من الـ 5:
    - FLOOR, CEIL, LEFT, RIGHT, BACK.
  - وبعدين يرسم:
    - Grid رفيعة + Frame قوية.
    - Crosses على الحائط الخلفي.
    - Tracers بتمشي على كل الـ segments، مع clip لكل وجه لوحده.

### هندسة الـ back wall (`handleResize`, `updateFaceCounts`)

- `handleResize`:
  - يحدد:
    - `vpX`, `vpY` من ratios.
    - عرض الحائط الخلفي `bw = W * backRatio`.
    - حجم الخلية الواحدة `cs = bw / cols`.
    - عدد الصفوف `_rows`:
      - لو `rows > 0` → يستخدمه.
      - غير كده → يحسبه أوتوماتيك بحيث المربعات تبقى تقريباً مربعات (نفس cell size).
    - ارتفاع الحائط `bh = _rows * cs`.
    - حدود الباك وول: `bx1`, `bx2`, `by1`, `by2`.
  - ينادي `updateFaceCounts()` عشان يحسب عمق كل وجه وعدد خطوطه.
  - يضبط الـ canvas/dpr والـ transform.

- `updateFaceCounts`:
  - بناءً على:
    - حجم الـ back wall في الـ screen.
    - مساحات floor/ceil/left/right في الـ screen.
  - يحسب `FR/CR/LR/RR` (عدد حلقات العمق لكل وجه) بحيث:
    - يطلع **مربعات شبه مربعات** قدر الإمكان.
    - مش مستطيلات متمددة (اللي كنت معترض عليها قبل).

### بناء الـ segments (`buildAllSegments`)

- يمسح `allSegs` ويضيف:
  - For floor:
    - خطوط من حافة الشاشة السفلية نحو حافة الباك وول، عمودياً على طول العرض (`FC` division).
    - حلقات depth على الـ floor (خطوط أفقية بين حافة الخلفية وحافة الشاشة السفلية).
  - For ceiling:
    - نفس الفكرة لكن فوق.
  - For left/right:
    - خطوط من الجوانب نحو الباك وول.
    - حلقات depth رأسية.
  - For back:
    - شبكة كاملة داخل مستطيل الباك وول.

كل `Seg` له:

- `x1,y1,x2,y2,len,face`.

### Tracers على الـ segments

- `tracerGroups = allSegs.map((_, i) => spawnGroup(i));`
  - لكل segment، مجموعة TracerInsts.

- `spawnGroup`:
  - زي grid worker:
    - Random speed/direction/delay/tail length لو `tracerRandomize = true`.
    - أو قيم ثابتة لو false.
  - `headPx` هو مكان الرأس على طول الـ segment (0..len).

### Loop و Drawing

- `startLoop` و `loop`:
  - نفس فكرة fixed timestep (20 FPS) زي worker الأول.

- `draw(dt)`:
  1. يبني static layer لو dirty:
     - الخلفية + grid + frame + crosses.
  2. يمسح الـ canvas ويرسم staticCanvas.
  3. لو tracers مفعّلة:
     - `update(dt)` يحرك كل رؤوس الـ tracers.
     - يحط كل tracer في array حسب وجهه (`byFace[face]`).
     - Pass 1: يرسم **جسم tracer** لكل وجه:
       - `clipFace(face)` → clip region.
       - `drawTracerBody` يرسمله gradient.
     - Pass 2: glow/head passes:
       - نفس فكرة multi-stroke (بدون filter) مع clip لكل وجه.
  4. يرسم `drawVignette()` في الآخر.

### `drawStaticContent`

- يرسم:
  - الخلفية (`fillRect`).
  - الخطوط الرفيعة لكل وجه (لو ظاهر).
  - frame كبير للغرفة (outline + diagonals).
  - back wall rect.
  - ثم **crosses** جوة back wall بس (عن طريق clip).

### Clip per face (`clipFace`)

- لكل face بيتبني path يحدد المنطقة:
  - FLOOR: مضلع بين (0,H) → (bx1,by2) → (bx2,by2) → (W,H).
  - CEIL:  (0,0) → (W,0) → (bx2,by1) → (bx1,by1).
  - LEFT, RIGHT, BACK: أشكال مناسبة.
  - بعد كده `ctx.clip()` عشان أي رسم بعده يتقص جوة المنطقة دي بس.

---

## 5) `layout.ts` و `layout.html`

### `layout.ts`

الملف: `src/app/layout/layout.ts`

- `import { Component, signal } from '@angular/core';`  
  يجيب decorator الكومبوننت، و `signal` عشان نستخدمه كـ state بسيط.

- استيراد:
  - `Footer`
  - `GtGridBackground`
  - `GtPerspectiveBox`
  - `GtLoader`
  - `TranslatePipe`

- `@Component({...})`:
  - `selector: 'app-layout'`
  - `imports: [...]` يضيف الكومبوننتس/pipe دي للـ template.
  - `templateUrl`, `styleUrl`.

- `export class Layout { ... }`:
  - `showLoader = signal(true);`  
    State بسيط نستخدمه لو حبينا نعرض/نخفي شاشة اللودنج (دلوقتي الكود في الـ HTML متعلّق كـ comments).
  - `onLoaderDone()`:
    - المفروض تغير `showLoader` لـ `false` لما اللودنج يخلص (إنت حالياً كاتب `true`، لو حبيت أقدر أعدله لك).

### `layout.html`

الملف: `src/app/layout/layout.html`

- الجزء الكبير الأول (grid demos) متعلّق داخل comment block — كان لتجارب سابقة على الـ grid.

- الجزء الفعّال حالياً:

```html
<div class="bg-sky-500 h-screen w-full flex items-center justify-center">
  <div class="bg-black relative m-auto perspective-origin-top-right"
       [style.width]="'gridContainer.ContainerWidth'  | translate"
       [style.height]="'gridContainer.ContainerHeight' | translate">
    <app-gt-perspective-box
      ... كل الـ Inputs جاية من 'box.*' في gridSetting.json ...
    ></app-gt-perspective-box>
  </div>
</div>

<app-footer></app-footer>
```

- يعني:
  - الخلفية سكاي-بلو، في النص container أسود بالحجم اللي في `gridContainer` من JSON.
  - جوه الـ container ده بنحط `app-gt-perspective-box` ونمرر كل الإعدادات من `public/i18n/gridSetting.json` عن طريق `| translate`.
  - في الآخر بنعرض `app-footer`.

- جزء اللودنج (`app-loader`) و `@if (showLoader())` كله متعلّق لحد دلوقتي، تقدر تفعلّه بسهولة لو حبيت.

---

## خلاصة سريعة

- **الكومبوننتس Angular** (`GtGridBackground`, `GtPerspectiveBox`)  
  = مجرد **واجهات تحكم** للـ Web Workers:
  - Inputs → تتجمع في `getConfig()` → تتبعت للـ worker.
  - الكومبوننت نفسه **ما بيرسمش أي حاجة**.

- **الـ Workers**  
  = المسؤولة عن:
  - الحسابات الهندسية (grid / 3D room).
  - رسم الخطوط + crosses + tracers.
  - إدارة الأداء (FPS ثابت، static layer، DPR cap، pause/resume/hide/show).

- **`layout`**  
  = الـ shell اللي بيحط كل ده في صفحة واحدة، ويستخدم الـ JSON (`gridSetting.json`) عشان يخلي الإعدادات كلها من مكان واحد.

لو حابب أعمل ملف تاني مشابه لكن يشرح **شاشة اللودنج** والـ typing بالتفصيل برضه، قول لي وهنضيفه بنفس الـ style ده. 😉

