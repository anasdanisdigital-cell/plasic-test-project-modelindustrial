/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function SvgIcon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 16 16"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M12.403 6.159a.3.3 0 0 1-.088.204L8.19 10.487a.3.3 0 0 1-.204.089.3.3 0 0 1-.203-.089L3.658 6.363a.3.3 0 0 1-.089-.204c0-.07.036-.15.089-.204l.442-.442a.3.3 0 0 1 .204-.089c.07 0 .15.036.204.089L7.986 8.99l3.479-3.478a.3.3 0 0 1 .203-.089c.071 0 .15.036.204.089l.443.442a.3.3 0 0 1 .088.204z"
        }
      ></path>
    </svg>
  );
}

export default SvgIcon;
/* prettier-ignore-end */
