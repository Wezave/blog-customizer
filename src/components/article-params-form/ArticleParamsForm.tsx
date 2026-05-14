import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import styles from './ArticleParamsForm.module.scss';
import { useState } from 'react';
import {
	fontFamilyOptions,
	defaultArticleState,
} from 'src/constants/articleProps';

export const ArticleParamsForm = () => {
	const [isOpen, setIsOpen] = useState(true);
	const [selectedFont, setSelectedFont] = useState(
		defaultArticleState.fontFamilyOption.value
	);

	const toggleForm = () => setIsOpen(!isOpen);

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={toggleForm} />
			{isOpen && (
				<aside
					className={`${styles.container} ${
						isOpen ? styles.container_open : ''
					}`}>
					<form className={styles.form}>
						<select
							value={selectedFont}
							onChange={(e) => setSelectedFont(e.target.value)}>
							{fontFamilyOptions.map((option) => (
								<option key={option.value} value={option.value}>
									{option.title}
								</option>
							))}
						</select>
						<div className={styles.bottomContainer}>
							<Button title='Сбросить' htmlType='reset' type='clear' />
							<Button title='Применить' htmlType='submit' type='apply' />
						</div>
					</form>
				</aside>
			)}
		</>
	);
};
