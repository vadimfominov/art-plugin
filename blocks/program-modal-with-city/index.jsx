(function (wp) {
	const { registerBlockType } = wp.blocks;
	const { RichText } = wp.blockEditor || wp.editor;
	const { apiFetch } = wp;
	const {
		InspectorControls, useBlockProps
	} = wp.blockEditor;
	const {
		PanelBody,
		SelectControl
	} = wp.components;
	const {
		useState,
		useEffect
	} = wp.element
	const catIcon = (<svg version="1.0" xmlns="http://www.w3.org/2000/svg" width="512.000000pt" height="512.000000pt" viewBox="0 0 512.000000 512.000000" preserveAspectRatio="xMidYMid meet">
		<g transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)" fill="#000000" stroke="none">
			<path d="M2330 5110 c-481 -43 -952 -231 -1350 -538 -109 -84 -348 -323 -432 -432 -213 -276 -366 -580 -453 -897 -217 -790 -54 -1606 453 -2263 84 -109 323 -348 432 -432 343 -264 731 -437 1140 -508 718 -125 1432 55 2020 508 109 84 348 323 432 432 213 276 366 580 453 897 217 791 54 1606 -453 2263 -84 109 -323 348 -432 432 -526 406 -1165 595 -1810 538z m468 -271 c680 -73 1290 -444 1672 -1016 386 -577 484 -1320 263 -1987 -108 -326 -287 -617 -533 -870 -196 -201 -382 -337 -629 -460 -638 -316 -1384 -316 -2022 0 -247 123 -433 259 -629 460 -185 190 -296 347 -414 585 -316 636 -315 1382 1 2021 227 458 584 815 1042 1042 232 114 507 196 756 224 114 13 379 14 493 1z" />
			<path d="M1895 3674 l-25 -27 0 -1059 c0 -740 3 -1065 11 -1080 20 -38 68 -48 234 -48 166 0 214 10 234 48 7 14 11 142 11 382 0 402 2 418 60 439 23 7 158 11 422 11 260 0 396 4 410 11 37 20 48 69 48 214 0 145 -11 194 -48 214 -14 7 -150 11 -410 11 -264 0 -399 4 -422 11 -50 18 -60 55 -60 217 0 77 5 153 11 171 21 61 23 61 504 61 l437 0 29 29 29 29 0 170 c0 166 0 170 -25 196 l-24 26 -701 0 -701 0 -24 -26z" />
		</g>
	</svg>);
	const iconArr = (<svg width="14" height="6" viewBox="0 0 14 6" fill="none" xmlns="http://www.w3.org/2000/svg">
		<path d="M10.58 5.5C10.78 5.07333 10.9733 4.7 11.16 4.38C11.36 4.06 11.5533 3.79333 11.74 3.58H0.0800003V2.74H11.74C11.5533 2.51333 11.36 2.24 11.16 1.92C10.9733 1.6 10.78 1.23333 10.58 0.82H11.28C12.12 1.79333 13 2.51333 13.92 2.98V3.34C13 3.79333 12.12 4.51333 11.28 5.5H10.58Z" fill="#30A933" />
	</svg>);
	registerBlockType("fv/program-modal-with-city", {
		title: 'Заявка на программу с городом',
		icon: catIcon,
		category: 'common',
		keywords: ['Заявка на программу с городом', 'фке', 'art'],
		attributes: {
			title: {
				type: 'string',
				default: ''
			},
			description: {
				type: 'string',
				default: ''
			},
			privacyPolicyLink: {
				type: 'string',
				default: ''
			},
			agreePolicyLink: {
				type: 'string',
				default: ''
			}
		},
		edit: Edit,
		save: Save
	});
	function Edit(props) {
		const {
			attributes: {
				title,
				privacyPolicyLink,
				description,
				agreePolicyLink
			},
			className,
			isSelected,
			setAttributes
		} = props;
		// Добавляем состояние для страниц
		const [pages, setPages] = useState([]);
		// Получаем список страниц при загрузке компонента
		useEffect(() => {
			apiFetch({ path: '/wp/v2/pages?per_page=100' }).then((pages) => {
				const pageOptions = pages.map((page) => ({
					label: page.title.rendered,
					value: page.link
				}));
				setPages(pageOptions);
			});
		}, []);
		const blockProps = useBlockProps();

		return [
			<InspectorControls>
				<PanelBody title="Настройки">
					<SelectControl
						label="Страница политики конфиденциальности"
						value={privacyPolicyLink}
						options={[
							{ label: 'Выберите страницу', value: '' },
							...pages
						]}
						onChange={(value) => setAttributes({ privacyPolicyLink: value })}
						__nextHasNoMarginBottom={true}
						__next40pxDefaultSize={true}
					/>
					<SelectControl
						label="Страница для согласия"
						value={agreePolicyLink}
						options={[
							{ label: 'Выберите страницу', value: '' },
							...pages
						]}
						onChange={(value) => setAttributes({ agreePolicyLink: value })}
						__nextHasNoMarginBottom={true}
						__next40pxDefaultSize={true}
					/>
				</PanelBody>
			</InspectorControls>,
			<div {...blockProps}>
				<div className={'modal-wrapper'}>
					<form className={'modal-content'}>
						<span className={'close-modal'}></span>
						<div className={'title-modal'}>
							<RichText
								tagName="span"
								onChange={(value) => setAttributes({ title: value })}
								value={title}
								placeholder="Укажите заголовок..."
							// allowedFormats={['core/text-color']}
							/>
						</div>
						<div className={'container-step'}>
							<div className={'step step-1 fronted'}>
								<span className={'subtitle-step'}>Шаг 1</span>
								<span className={'title-step'}>Информация о ребенке</span>
								<input required type={'text'} name={'childName1'} aria-label={'Фамилия ребенка'} placeholder={'Фамилия ребенка'} />
								<input required type={'text'} name={'childName2'} aria-label={'Имя ребенка'} placeholder={'Имя ребенка'} />
								<input required type={'text'} name={'childName3'} aria-label={'Отчество ребенка'} placeholder={'Отчество ребенка'} />
								<input required type={'text'} name={'birthdate'} aria-label={'Дата рождения'} placeholder={'Дата рождения'} />
								<div className={'city-checkbox'}>
									<label className={'checkbox'}>
										<input type={'radio'} name={'city'} value="Москва" aria-label={'Москва'} />
										<span className={'title'}>Москва</span>
									</label>
									<label className={'checkbox'}>
										<input type={'radio'} name={'city'} value="Санкт-Петербург" aria-label={'Санкт-Петербург'} />
										<span className={'title'}>Санкт-Петербург</span>
									</label>
								</div>
								<div className={'btn-block'}>
									<div className={'back disabled'}>{iconArr}</div>
									<button type="button" className={'next next-step'}>Следующий шаг <span>{iconArr}</span></button>
								</div>
							</div>
							<div className={'step step-2 backend'}>
								<span className={'subtitle-step'}>Шаг 2</span>
								<span className={'title-step'}>Информация о родителе</span>
								<input required type={'text'} name={'parentName1'} aria-label={'Фамилия родителя'} placeholder={'Фамилия родителя'} />
								<input required type={'text'} name={'parentName2'} aria-label={'Имя родителя'} placeholder={'Имя родителя'} />
								<input required type={'text'} name={'parentName3'} aria-label={'Отчество родителя'} placeholder={'Отчество родителя'} />
								<input required type={'email'} name={'parentEmail'} aria-label={'Email'} placeholder={'Email'} />
								<input required type={'tel'} name={'parentPhone'} aria-label={'+7 (999) 999-99-99'} placeholder={'+7 (999) 999-99-99'} />
								<div className="group-btn">
									<span className={'title'}>Как вам удобнее, чтобы мы с вами связались?</span>
									<div className={'city-checkbox'}>
										<label className={'checkbox'}>
											<input type={'radio'} name={'type_communication'} value="Телефон" aria-label={'Телефон'} defaultChecked />
											<span className={'title'}>Телефон</span>
										</label>
										<label className={'checkbox'}>
											<input type={'radio'} name={'type_communication'} value="Telegram" aria-label={'Telegram'} />
											<span className={'title'}>Telegram</span>
										</label>
										<label className={'checkbox'}>
											<input type={'radio'} name={'type_communication'} value="MAX" aria-label={'MAX'} />
											<span className={'title'}>MAX</span>
										</label>
										<label className={'checkbox'}>
											<input type={'radio'} name={'type_communication'} value="Почта" aria-label={'Почта'} />
											<span className={'title'}>Почта</span>
										</label>
									</div>
									<div className={'telegram-field'}>
										<input
											type={'text'}
											name={'telegramUsername'}
											aria-label={'Username в Telegram'}
											placeholder={'Ваш username в Telegram (@username)'}
											pattern={'^@?[A-Za-z0-9_]{5,32}$'}
										/>
									</div>
								</div>

								<label className={'checkbox'}>
									<input required type={'checkbox'} name={'agree'} aria-label={'Согласие'} />
									<span className={'title'}>
										Я даю <a href={agreePolicyLink} target="_blank" aria-label="согласие">согласие</a> на обработку персональных данных.
										Условия обработки персональных данных указаны в <a href={privacyPolicyLink} target="_blank" aria-label="Политике конфиденциальности">Политике конфиденциальности</a>
									</span>
								</label>
								<div className={'btn-block'}>
									<div className={'back back-step'}>{iconArr}</div>
									<button type="submit" className={'next send-btn'}>Оставить заявку <span>{iconArr}</span></button>
								</div>
							</div>
						</div>
						<input type="hidden" name="titleForm" value="" />
						<input type="hidden" name="titleProduct" value="" />
						<input type="hidden" name="referer" value="" />
						<input type="hidden" name="dataStart" value="" />
						<RichText
							tagName="p"
							onChange={(value) => setAttributes({ description: value })}
							value={description}
							placeholder="description..."
						// allowedFormats={[]}
						/>
					</form>
				</div>
			</div>
		];
	}
	function Save(props) {
		const {
			attributes: {
				title,
				description,
				privacyPolicyLink,
				agreePolicyLink
			},
			className
		} = props;
		const blockProps = useBlockProps.save();

		return (
			<div {...blockProps}>
				<div className={'modal-wrapper'}>
					<form className={'modal-content'}>
						<span className={'close-modal'}></span>
						<div className={'title-modal'}>
							<RichText.Content tagName="span" value={title} />
						</div>
						<div className={'container-step'}>
							<div className={'step step-1 fronted'}>
								<span className={'subtitle-step'}>Шаг 1</span>
								<span className={'title-step'}>Информация о ребенке</span>
								<input required type={'text'} name={'childName1'} aria-label={'Фамилия ребенка'} placeholder={'Фамилия ребенка'} />
								<input required type={'text'} name={'childName2'} aria-label={'Имя ребенка'} placeholder={'Имя ребенка'} />
								<input required type={'text'} name={'childName3'} aria-label={'Отчество ребенка'} placeholder={'Отчество ребенка'} />
								<input required type={'text'} name={'birthdate'} aria-label={'Дата рождения'} placeholder={'Дата рождения'} />
								<div className={'city-checkbox'}>
									<label className={'checkbox'}>
										<input type={'radio'} name={'city'} value="Москва" aria-label={'Москва'} />
										<span className={'title'}>Москва</span>
									</label>
									<label className={'checkbox'}>
										<input type={'radio'} name={'city'} value="Санкт-Петербург" aria-label={'Санкт-Петербург'} />
										<span className={'title'}>Санкт-Петербург</span>
									</label>
								</div>
								<div className={'btn-block'}>
									<div className={'back disabled'}>{iconArr}</div>
									<button type="button" className={'next next-step'}>Следующий шаг <span>{iconArr}</span></button>
								</div>
							</div>
							<div className={'step step-2 backend'}>
								<span className={'subtitle-step'}>Шаг 2</span>
								<span className={'title-step'}>Информация о родителе</span>
								<input required type={'text'} name={'parentName1'} aria-label={'Фамилия родителя'} placeholder={'Фамилия родителя'} />
								<input required type={'text'} name={'parentName2'} aria-label={'Имя родителя'} placeholder={'Имя родителя'} />
								<input required type={'text'} name={'parentName3'} aria-label={'Отчество родителя'} placeholder={'Отчество родителя'} />
								<input required type={'email'} name={'parentEmail'} aria-label={'Email'} placeholder={'Email'} />
								<input required type={'tel'} name={'parentPhone'} aria-label={'+7 (999) 999-99-99'} placeholder={'+7 (999) 999-99-99'} />
								<div className="group-btn">
									<span className={'title'}>Как вам удобнее, чтобы мы с вами связались?</span>
									<div className={'city-checkbox'}>
										<label className={'checkbox'}>
											<input type={'radio'} name={'type_communication'} value="Телефон" aria-label={'Телефон'} checked />
											<span className={'title'}>Телефон</span>
										</label>
										<label className={'checkbox'}>
											<input type={'radio'} name={'type_communication'} value="Telegram" aria-label={'Telegram'} />
											<span className={'title'}>Telegram</span>
										</label>
										<label className={'checkbox'}>
											<input type={'radio'} name={'type_communication'} value="MAX" aria-label={'MAX'} />
											<span className={'title'}>MAX</span>
										</label>
										<label className={'checkbox'}>
											<input type={'radio'} name={'type_communication'} value="Почта" aria-label={'Почта'} />
											<span className={'title'}>Почта</span>
										</label>
									</div>
									<div className={'telegram-field'}>
										<input
											type={'text'}
											name={'telegramUsername'}
											aria-label={'Username в Telegram'}
											placeholder={'Ваш username в Telegram (@username)'}
											pattern={'^@?[A-Za-z0-9_]{5,32}$'}
										/>
									</div>
								</div>
								<label className={'checkbox'}>
									<input required type={'checkbox'} name={'agree'} aria-label={'Согласие'} />
									<span className={'title'}>
										Я даю <a href={agreePolicyLink} target="_blank" aria-label="согласие">согласие</a> на обработку персональных данных.
										Условия обработки персональных данных указаны в <a href={privacyPolicyLink} target="_blank" aria-label="Политике конфиденциальности">Политике конфиденциальности</a>
									</span>
								</label>
								<div className={'btn-block'}>
									<div className={'back back-step'}>{iconArr}</div>
									<button type="submit" className={'next send-btn'}>Оставить заявку <span>{iconArr}</span></button>
								</div>
							</div>
						</div>
						<input type="hidden" name="titleForm" value="" />
						<input type="hidden" name="titleProduct" value="" />
						<input type="hidden" name="referer" value="" />
						<input type="hidden" name="dataStart" value="" />
						{description && <RichText.Content tagName="p" value={description} />}
					</form>
				</div>
			</div>
		)
	};
})(
	window.wp
);