/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector14Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 2 2"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M1.065.301.25.774.567.166a.2.2 0 0 0 0-.157C.544-.014.499.009.476.054L.023.909S.023.93 0 .93v.091s0 .022.023.022l.453.338H.52c.023 0 .046-.023.046-.068.022-.045.022-.112 0-.135L.249.931 1.065.46c.045-.023.068-.09.068-.135C1.133.3 1.11.279 1.065.3z"
        }
        opacity={".3"}
      ></path>
    </svg>
  );
}

export default Vector14Icon;
/* prettier-ignore-end */
