/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector51Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 20 47"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.295 46.584c-.023.022-.046.022-.068.022H.204c-.023 0-.045.023-.068.023-.113 0-.136-.136-.136-.225V11.5a.8.8 0 0 1 .136-.428c.09-.135.204-.27.317-.337L19.126.045c.068-.023.113-.045.159-.045.022 0 .09 0 .136.112 0 .046.022.068.022.113v34.926c0 .316 0 .518-.408.743z"
        }
      ></path>
    </svg>
  );
}

export default Vector51Icon;
/* prettier-ignore-end */
