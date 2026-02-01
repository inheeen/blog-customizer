import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';

import styles from './ArticleParamsForm.module.scss';

type Props = {
	initialState: ArticleStateType;
	onApply: (state: ArticleStateType) => void;
	onReset: () => void;
};

export const ArticleParamsForm = ({
	initialState,
	onApply,
	onReset,
}: Props) => {
	const [isOpen, setIsOpen] = useState(false);

	const [draftState, setDraftState] = useState<ArticleStateType>(initialState);

	const rootRef = useRef<HTMLDivElement | null>(null);

	const toggle = () => setIsOpen((v) => !v);
	const close = () => setIsOpen(false);
	useEffect(() => {
		if (!isOpen) return;

		const onMouseDown = (e: MouseEvent) => {
			const target = e.target as Node;
			if (rootRef.current && !rootRef.current.contains(target)) {
				close();
			}
		};

		document.addEventListener('mousedown', onMouseDown);
		return () => document.removeEventListener('mousedown', onMouseDown);
	}, [isOpen]);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		onApply(draftState);
		close();
	};

	const handleReset = () => {
		setDraftState(initialState);

		onReset();
		close();
	};

	return (
		<div ref={rootRef}>
			<ArrowButton isOpen={isOpen} onClick={toggle} />

			<aside
				className={clsx(styles.container, isOpen && styles.container_open)}>
				<form className={styles.form} onSubmit={handleSubmit}>
					<Select
						title='Шрифт'
						placeholder='Выберите шрифт'
						options={fontFamilyOptions}
						selected={draftState.fontFamilyOption}
						onChange={(opt) =>
							setDraftState((s) => ({ ...s, fontFamilyOption: opt }))
						}
					/>

					<Select
						title='Размер шрифта'
						placeholder='Выберите размер'
						options={fontSizeOptions}
						selected={draftState.fontSizeOption}
						onChange={(opt) =>
							setDraftState((s) => ({ ...s, fontSizeOption: opt }))
						}
					/>

					<Select
						title='Цвет текста'
						placeholder='Выберите цвет'
						options={fontColors}
						selected={draftState.fontColor}
						onChange={(opt) => setDraftState((s) => ({ ...s, fontColor: opt }))}
					/>

					<Select
						title='Цвет фона'
						placeholder='Выберите фон'
						options={backgroundColors}
						selected={draftState.backgroundColor}
						onChange={(opt) =>
							setDraftState((s) => ({ ...s, backgroundColor: opt }))
						}
					/>

					<RadioGroup
						title='Ширина контента'
						name='contentWidth'
						options={contentWidthArr}
						selected={draftState.contentWidth}
						onChange={(opt) =>
							setDraftState((s) => ({ ...s, contentWidth: opt }))
						}
					/>

					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='button'
							type='clear'
							onClick={handleReset}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</div>
	);
};
