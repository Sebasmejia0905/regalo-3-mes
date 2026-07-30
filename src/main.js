import './style.css'

document.querySelector('#app').innerHTML = `
  <main>
    <div class="intro">
      <h1>Perdón por no haberte escrito una carta</h1>

      <button id="startButton" type="button">
        Felices 3 meses
      </button>
    </div>
  </main>
`
const startButton = document.querySelector('#startButton')

startButton.addEventListener('click', () => {
  const intro = document.querySelector('.intro')

  intro.classList.add('intro--hidden')
  document.body.style.background = '#000000'

  setTimeout(() => {
  document.querySelector('main').innerHTML = `
    <section class="scene">
      <svg
  class="cats"
  viewBox="0 0 400 600"
  xmlns="http://www.w3.org/2000/svg"
>

  <!-- GATO DE ATRÁS -->
  <g class="cat cat--back">

    <g class="cat cat--back">

  <path
    class="outline"
    d="
      M 165 235
      C 160 205, 160 165, 170 125
      C 174 108, 184 94, 197 88

      L 230 110

      C 247 102, 265 98, 285 99

      L 315 65

      C 330 77, 341 96, 345 118

      C 362 135, 370 158, 368 184
      C 366 218, 354 245, 338 263

      C 342 300, 361 339, 374 380
      C 389 430, 395 487, 394 540
    "
  />

  <path
    class="detail"
    d="
      M 180 128
      L 195 105
      L 213 123
    "
  />

  <path
    class="detail"
    d="
      M 300 103
      L 315 80
      L 330 111
    "
  />

  <path
    class="detail"
    d="
      M 225 166
      C 220 174, 223 185, 229 190
    "
  />

  <path
    class="detail"
    d="
      M 304 155
      C 299 165, 302 177, 308 182
    "
  />

  <path
    class="detail"
    d="
      M 268 193
      L 276 198
      L 268 203
    "
  />

  <path
    class="detail"
    d="
      M 270 205
      C 267 220, 254 225, 244 215

      M 270 205
      C 275 218, 289 219, 298 208
    "
  />

</g>


  <!-- GATO DE ADELANTE -->
  <g class="cat cat--front">

    <g class="cat cat--front">

  <path
    class="outline"
    d="
      M 58 540

      C 62 480, 72 421, 90 365
      C 76 348, 72 329, 75 307

      C 77 275, 88 248, 103 229

      L 126 184

      C 140 189, 154 202, 164 222

      C 191 224, 214 232, 235 245

      L 275 229

      C 286 244, 290 268, 286 294

      C 294 321, 289 347, 274 365

      C 287 416, 296 479, 301 540
    "
  />

  <path
    class="detail"
    d="
      M 112 222
      L 127 196
      L 145 225
    "
  />

  <path
    class="detail"
    d="
      M 250 252
      L 272 238
      L 278 270
    "
  />

  <path
    class="detail"
    d="
      M 151 294
      C 146 303, 147 314, 153 319
    "
  />

  <path
    class="detail"
    d="
      M 222 303
      C 217 312, 219 323, 225 328
    "
  />

  <path
    class="detail"
    d="
      M 187 329
      L 195 334
      L 187 339
    "
  />

  <path
    class="detail"
    d="
      M 189 340
      C 187 352, 176 357, 167 348

      M 189 340
      C 194 352, 205 355, 213 347
    "
  />

  <path
    class="detail"
    d="
      M 93 304
      L 54 294

      M 91 317
      L 50 317
    "
  />

  <path
    class="detail"
    d="
      M 274 319
      L 311 326

      M 271 334
      L 307 348
    "
  />

</g>
<g class="love-text" transform="matrix(1.3 0 0 1.3 -5 -171)">

  <!-- T -->
  <path
    class="love-letter"
    d="
      M 82 548
      L 118 548

      M 100 548
      L 100 585
    "
  />

  <!-- e -->
  <path
    class="love-letter"
    d="
      M 128 570
      C 128 558, 148 557, 149 568
      C 149 575, 134 576, 128 570
      C 128 581, 138 587, 149 580
    "
  />

  <!-- a -->
  <path
    class="love-letter"
    d="
      M 172 575
      C 172 563, 192 562, 192 575
      C 192 587, 172 587, 172 575

      M 192 563
      L 192 585
    "
  />

  <!-- m -->
  <path
    class="love-letter"
    d="
      M 211 585
      L 211 563

      M 211 570
      C 216 560, 225 561, 225 570
      L 225 585

      M 225 570
      C 230 560, 240 561, 240 570
      L 240 585
    "
  />

  <!-- o -->
  <path
    class="love-letter"
    d="
      M 260 574
      C 260 561, 281 561, 281 574
      C 281 587, 260 587, 260 574
    "
  />

</g>
</svg>
    </section>
  `
}, 1200)
})