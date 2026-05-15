import { CSSProperties, useEffect, useState } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select/Select';
import { RadioGroup } from 'src/ui/radio-group/RadioGroup';
import styles from './ArticleParamsForm.module.scss';
import {
	fontFamilyOptions,
	defaultArticleState,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
} from 'src/constants/articleProps';
import type { OptionType } from 'src/constants/articleProps';
import { Separator } from 'src/ui/separator';

type PropsParameters = {
	onApply: (props: CSSProperties) => void;
};

export const ArticleParamsForm = ({ onApply }: PropsParameters) => {
	const [isOpen, setIsOpen] = useState(false);
	const [selectedFont, setSelectedFont] = useState<OptionType>(
		defaultArticleState.fontFamilyOption
	);
	const [fontSize, setFontSize] = useState<OptionType>(fontSizeOptions[0]);
	const [fontColor, setFontColor] = useState<OptionType>(fontColors[0]);
	const [backgroundColor, setBackgroundColor] = useState<OptionType>(
		backgroundColors[0]
	);
	const [contentWidth, setContentWidth] = useState<OptionType>(
		contentWidthArr[0]
	);

	const handleReset = () => {
		setSelectedFont(defaultArticleState.fontFamilyOption);
		setFontSize(defaultArticleState.fontSizeOption);
		setFontColor(defaultArticleState.fontColor);
		setBackgroundColor(defaultArticleState.backgroundColor);
		setContentWidth(defaultArticleState.contentWidth);
	};

	const handleApply = (e: React.FormEvent) => {
		e.preventDefault();
		onApply({
			'--font-family': selectedFont.value,
			'--font-size': fontSize.value,
			'--font-color': fontColor.value,
			'--bg-color': backgroundColor.value,
			'--container-width': contentWidth.value,
		} as CSSProperties);
	};

	useEffect(() => {
		handleReset();
	}, [isOpen === false]);

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
			{isOpen && (
				<aside
					className={`${styles.container} ${
						isOpen ? styles.container_open : ''
					}`}>
					<form className={styles.form} onSubmit={handleApply}>
						<h1 className={styles.formTitle}>Задайте параметры</h1>

						<Select
							title='Шрифт'
							selected={selectedFont}
							options={fontFamilyOptions}
							onChange={setSelectedFont}
						/>

						<RadioGroup
							name='fontSize'
							title='Размер шрифта'
							options={fontSizeOptions}
							selected={fontSize}
							onChange={setFontSize}
						/>

						<Select
							title='Цвет шрифта'
							selected={fontColor}
							options={fontColors}
							onChange={setFontColor}
						/>

						<Separator />

						<Select
							title='Цвет фона'
							selected={backgroundColor}
							options={backgroundColors}
							onChange={setBackgroundColor}
						/>

						<Select
							title='Ширина контента'
							selected={contentWidth}
							options={contentWidthArr}
							onChange={setContentWidth}
						/>

						<div className={styles.bottomContainer}>
							<Button
								title='Сбросить'
								htmlType='reset'
								type='clear'
								onClick={handleReset}
							/>
							<Button title='Применить' htmlType='submit' type='apply' />
						</div>
					</form>
				</aside>
			)}
		</>
	);
};
