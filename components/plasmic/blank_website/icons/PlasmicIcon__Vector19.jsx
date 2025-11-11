/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector19Icon(props) {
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
          "M.295 1.688H.249C.204 1.665.16 1.62.181 1.553l.046-.383-.182-.135A.17.17 0 0 1 0 .923C0 .855.023.788.068.765L.34.563.363.54.476.135C.499.068.544 0 .612 0c.045 0 .09.023.113.068l.113.225.227-.09c.045-.023.09 0 .136.022.045.045.045.113 0 .18L.997.788V.81l.045.338a.26.26 0 0 1-.068.18.17.17 0 0 1-.113.045L.634 1.35l-.249.315s-.045.023-.09.023M.18.9l.182.135c.045.023.045.068.045.135l-.023.248.159-.203c.045-.045.068-.067.136-.067l.226.022v-.022L.861.81c0-.045 0-.09.023-.112L1.065.36.884.428Q.782.462.748.36L.658.18.543.54C.52.585.499.63.476.653z"
        }
      ></path>
    </svg>
  );
}

export default Vector19Icon;
/* prettier-ignore-end */
