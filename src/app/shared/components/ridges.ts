import { Component } from '@angular/core';

/** Montanhas de Assis em camadas, com a estrada seguindo até o horizonte. */
@Component({
  selector: 'app-ridges',
  template: `
    <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="ridge-sun" cx="1010" cy="200" r="420" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#ffe2a6" stop-opacity=".95" />
          <stop offset=".12" stop-color="#edbd62" stop-opacity=".5" />
          <stop offset="1" stop-color="#edbd62" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect y="-240" width="1440" height="560" fill="url(#ridge-sun)" />
      <path
        fill="#365a88"
        d="M0 178c60-22 96-52 150-50s88 34 150 14 104-62 168-52 92 50 160 46 108-46 170-34 88 58 150 66 120-8 176-34 100-46 160-34 100 26 156 14v206H0Z"
      />
      <path
        fill="#264873"
        d="M0 222c80-30 150-46 230-28s130 20 210-8 150-24 220 6 150 34 240 34 160-10 240-36 140-20 200 0 70 14 100 8v122H0Z"
      />
      <path fill="#0a1628" d="M0 262c200-22 420-28 640-24s520-10 800 6v76H0Z" />
      <path
        fill="#22365a"
        d="M1006 239h8c10 9 4 14-26 22-44 12-52 26-8 59H700c20-34 110-50 190-58 64-7 108-13 116-23Z"
      />
      <path
        fill="none"
        stroke="#edbd62"
        stroke-width="3"
        stroke-dasharray="16 11"
        d="M846 320c4-28 66-46 114-58 28-7 46-13 50-22"
      />
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    @media (max-width: 700px) {
      svg {
        width: 240%;
        max-width: none;
        margin-left: -110%;
      }
    }
  `,
})
export class Ridges {}
