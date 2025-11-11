/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector69Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 7 13"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.878 12.235q-.368.212-.629.075Q0 12.166 0 11.74q0-.438.25-.87.26-.438.628-.65l.439-.253-.415.636v-2.89l.403.164-.652.377q-.273.158-.463.062Q0 8.206 0 7.905q0-.33.19-.644.189-.315.463-.473l.652-.376-.403.685V5.646q0-.96.332-1.877a5.6 5.6 0 0 1 1.02-1.726A6.5 6.5 0 0 1 3.986.632 5.3 5.3 0 0 1 5.042.159q.534-.17.89-.157.32-.021.45.192.132.212.095.534a1.9 1.9 0 0 1-.201.65 1.8 1.8 0 0 1-.415.542.9.9 0 0 1-.594.219 1.6 1.6 0 0 0-.57.096 3 3 0 0 0-.533.24q-.58.335-.842.8-.25.46-.25 1.008v1.506l-.213-.274 1.424-.821q.285-.165.474-.069.19.096.19.425 0 .3-.19.63a1.33 1.33 0 0 1-.474.48l-1.21.698v2.096l2.574-1.486q.38-.22.629-.076t.249.582q0 .425-.25.857a1.7 1.7 0 0 1-.628.65l-4.77 2.754z"
        }
      ></path>
    </svg>
  );
}

export default Vector69Icon;
/* prettier-ignore-end */
