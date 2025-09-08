const breakpointHandler = (dimensions, stylesArray) => {
  const { height, width } = dimensions

  if (width < 639) {
    console.log(stylesArray[0])
    return stylesArray[0]
  } else if (width >= 640 && width <= 767) {
    return stylesArray[1]
  } else if (width >= 768 && width <= 1023) {
    return stylesArray[2]
  } else if (width >= 1024 && width <= 1279) {
    return stylesArray[3]
  } else if (width >= 1280 && width <= 1536) {
    return stylesArray[4]
  }
}

export default breakpointHandler
