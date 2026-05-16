import { useEffect, useRef, useState } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select/Select';
import { RadioGroup } from 'src/ui/radio-group/RadioGroup';
import { Separator } from 'src/ui/separator';
import styles from './ArticleParamsForm.module.scss';
import {
	fontFamilyOptions,
	defaultArticleState,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
} from 'src/constants/articleProps';
import type { ArticleStateType } from 'src/constants/articleProps';
import clsx from 'clsx';

type ArticleParamsFormProps = {
	appliedParams: ArticleStateType;
	onApply: (params: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
	appliedParams,
	onApply,
}: ArticleParamsFormProps) => {
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	const [formState, setFormState] = useState<ArticleStateType>({
		fontFamilyOption: appliedParams.fontFamilyOption,
		fontSizeOption: appliedParams.fontSizeOption,
		fontColor: appliedParams.fontColor,
		backgroundColor: appliedParams.backgroundColor,
		contentWidth: appliedParams.contentWidth,
	});

	const sidebarRef = useRef<HTMLElement>(null);
	const arrowRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!isSidebarOpen) return;

		const handleClickOutside = (event: MouseEvent) => {
			const target = event.target as Node;
			if (
				sidebarRef.current?.contains(target) ||
				arrowRef.current?.contains(target)
			) {
				return;
			}
			setIsSidebarOpen(false);
		};
		document.addEventListener('click', handleClickOutside);

		return () => {
			document.removeEventListener('click', handleClickOutside);
		};
	}, [isSidebarOpen]);

	const handleApply = (e: React.FormEvent) => {
		e.preventDefault();
		onApply(formState);
		// setIsSidebarOpen(false); — закрытие сайдабра при применении стилей
	};

	const handleReset = () => {
		setFormState(defaultArticleState);
		onApply(defaultArticleState);
	};

	return (
		<>
			<div ref={arrowRef}>
				{' '}
				{/* чтобы не закрывалось при нажатии на стрелку, когда сайдбар еще не открыт */}
				<ArrowButton
					isSidebarOpen={isSidebarOpen}
					onClick={() => setIsSidebarOpen(!isSidebarOpen)}
				/>
			</div>

			<aside
				ref={sidebarRef}
				className={clsx(styles.container, {
					[styles.container_open]: isSidebarOpen,
				})}>
				<form
					className={styles.form}
					onSubmit={handleApply}
					onReset={handleReset}>
					<h1 className={styles.formTitle}>Задайте параметры</h1>

					<Select
						title='Шрифт'
						selected={formState.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(option) =>
							setFormState((prev) => ({ ...prev, fontFamilyOption: option }))
						}
					/>

					<RadioGroup
						name='fontSize'
						title='Размер шрифта'
						options={fontSizeOptions}
						selected={formState.fontSizeOption}
						onChange={(option) =>
							setFormState((prev) => ({ ...prev, fontSizeOption: option }))
						}
					/>

					<Select
						title='Цвет шрифта'
						options={fontColors}
						selected={formState.fontColor}
						onChange={(option) =>
							setFormState((prev) => ({ ...prev, fontColor: option }))
						}
					/>

					<Separator />

					<Select
						title='Цвет фона'
						options={backgroundColors}
						selected={formState.backgroundColor}
						onChange={(option) =>
							setFormState((prev) => ({ ...prev, backgroundColor: option }))
						}
					/>

					<Select
						title='Ширина контента'
						options={contentWidthArr}
						selected={formState.contentWidth}
						onChange={(option) =>
							setFormState((prev) => ({ ...prev, contentWidth: option }))
						}
					/>

					<div className={clsx(styles.bottomContainer)}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
