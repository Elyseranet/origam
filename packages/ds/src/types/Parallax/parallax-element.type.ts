import OrigamParallaxElement from '../../components/Parallax/OrigamParallaxElement.vue'
import { PARALLAX_ELEMENT_TYPE } from '../../enums/Parallax/parallax-element.enum'

/*********************************************************
 * TParallaxElementType
 *
 * @description
 * Movement applied to a parallax element: scale, translate, rotate, depth or
 * custom.
 ********************************************************/
export type TParallaxElementType = `${PARALLAX_ELEMENT_TYPE}`

/*********************************************************
 * TOrigamParallaxElement
 *
 * @description
 * Instance type of `<OrigamParallaxElement>`, for typing a template ref.
 ********************************************************/
export type TOrigamParallaxElement = InstanceType<typeof OrigamParallaxElement>
