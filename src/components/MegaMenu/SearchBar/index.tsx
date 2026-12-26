import "@yoonghan/walcron-microfrontend-shared/dist/style.css"
import { faSearch } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { animated, useSpring } from "@react-spring/web"
import { useCallback, useEffect, useState } from "react"
import CommandBar from "@/components/CommandBar"

function SearchBar() {
	const [isJsEnabled, setIsJsEnabled] = useState(false)
	const [isCommand, setIsCommand] = useState(false)

	const springCommand = useSpring({
		scale: isCommand ? 1 : 0,
		height: isCommand ? "4rem" : "0",
		display: isCommand ? "block" : "none",
	})
	const springButton = useSpring({
		transform: isCommand ? "rotate(180deg)" : "rotate(0deg)",
	})

	const onSwitchClick = useCallback(() => {
		setIsCommand((prev) => !prev)
	}, [])

	useEffect(() => {
		setIsJsEnabled(true)
	}, [])

	return (
		isJsEnabled && (
			<div className="flex ml-auto">
				<animated.div
					style={{ ...springCommand }}
					data-testid="command-menu"
				>
					<CommandBar commandPromptOnly={true} />
				</animated.div>
				<animated.button
					onClick={onSwitchClick}
					style={{ ...springButton }}
					aria-label="search"
				>
					{" "}
					<FontAwesomeIcon icon={faSearch} className="px-2" />
				</animated.button>
			</div>
		)
	)
}

export default SearchBar