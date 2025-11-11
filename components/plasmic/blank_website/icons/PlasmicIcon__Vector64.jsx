/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector64Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 26 62"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M25.562.383c0 .022.022.067.022.09v45.976c0 .404 0 .562-.43.81L.52 61.39c-.023 0-.045.023-.045.023H.43c0-.023-.022-.045-.022-.09V15.348c0-.135.045-.315.159-.495.09-.158.204-.293.34-.36L25.493.405c.022 0 .045-.023.068-.023zM25.584 0a.6.6 0 0 0-.317.09L.68 14.178a1.33 1.33 0 0 0-.476.517c-.136.203-.204.45-.204.675v45.954c0 .315.159.495.385.495.045 0 .114 0 .159-.023h.022a.5.5 0 0 0 .114-.067l24.655-14.133c.612-.337.634-.697.634-1.147V.473c0-.068 0-.136-.022-.203-.068-.18-.181-.27-.363-.27"
        }
      ></path>
    </svg>
  );
}

export default Vector64Icon;
/* prettier-ignore-end */
