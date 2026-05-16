import { CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from '../article/Article';
import { ArticleParamsForm } from '../article-params-form/ArticleParamsForm';
import {
	defaultArticleState,
	ArticleStateType,
} from './../../constants/articleProps';

import styles from './app.module.scss';

export const App = () => {
	const [currentPageStyles, setCurrentPageStyles] =
		useState<ArticleStateType>(defaultArticleState);
	const pageStyles = {
		'--font-family': currentPageStyles.fontFamilyOption.value,
		'--font-size': currentPageStyles.fontSizeOption.value,
		'--font-color': currentPageStyles.fontColor.value,
		'--bg-color': currentPageStyles.backgroundColor.value,
		'--container-width': currentPageStyles.contentWidth.value,
	} as CSSProperties;

	return (
		<main className={clsx(styles.main)} style={pageStyles}>
			<ArticleParamsForm
				appliedParams={currentPageStyles}
				onApply={setCurrentPageStyles}
			/>
			<Article />
		</main>
	);
};
