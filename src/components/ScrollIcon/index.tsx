import { animated, useSpring } from "@react-spring/web"
import * as React from "react"
import styles from "./ScrollIcon.module.css"

interface Props {
	scrollContainer: React.RefObject<HTMLDivElement | null>
	text?: string
}

const ScrollIcon = ({ scrollContainer, text }: Props) => {
	const [isScrolled, setIsScrolled] = React.useState(false)
	const opacity = useSpring({ opacity: isScrolled ? 0 : 1 })

	const _controlIconDisplay = React.useCallback(() => {
		setIsScrolled(true)
	}, [])

	React.useEffect(() => {
		if (scrollContainer.current !== null) {
			const scrollRef = scrollContainer.current
			scrollRef.addEventListener("scroll", _controlIconDisplay, {
				passive: true,
			})

			return () => {
				queueMicrotask(() => {
					scrollRef.removeEventListener("scroll", _controlIconDisplay)
				})
			}
		}
	}, [_controlIconDisplay, scrollContainer])

	return (
		<animated.div style={opacity} className={styles.container}>
			<div
				className={`${styles.scroll} ${styles.icon}`}
				data-testid={"scroll-icon"}
			></div>
			{text && (
				<div className={`${styles.scroll} ${styles.text}`}>{text}</div>
			)}
		</animated.div>
	)
}

export default ScrollIcon