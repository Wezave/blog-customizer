import { useEffect, useState } from 'react';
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
import type { ArticleStateType, OptionType } from 'src/constants/articleProps';
import { Separator } from 'src/ui/separator';

type PropsParameters = {
	appliedParams: ArticleStateType;
	onApply: (params: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
	appliedParams,
	onApply,
}: PropsParameters) => {
	const [isOpen, setIsOpen] = useState(false);
	const [selectedFont, setSelectedFont] = useState<OptionType>(
		appliedParams.fontFamilyOption
	);
	const [fontSize, setFontSize] = useState<OptionType>(
		appliedParams.fontSizeOption
	);
	const [fontColor, setFontColor] = useState<OptionType>(
		appliedParams.fontColor
	);
	const [backgroundColor, setBackgroundColor] = useState<OptionType>(
		appliedParams.backgroundColor
	);
	const [contentWidth, setContentWidth] = useState<OptionType>(
		appliedParams.contentWidth
	);

	useEffect(() => {
		if (!isOpen) {
			setSelectedFont(appliedParams.fontFamilyOption);
			setFontSize(appliedParams.fontSizeOption);
			setFontColor(appliedParams.fontColor);
			setBackgroundColor(appliedParams.backgroundColor);
			setContentWidth(appliedParams.contentWidth);
		}
	}, [isOpen, appliedParams]);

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
			fontFamilyOption: selectedFont,
			fontSizeOption: fontSize,
			fontColor: fontColor,
			backgroundColor: backgroundColor,
			contentWidth: contentWidth,
		});
	};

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
