import DataTables, {
	Api,
	ColumnSelector,
	Dom,
	HeaderStructure
} from 'datatables.net';
import Buttons from './Buttons';
import './interface';

export default DataTables;

/* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *
 * DataTables' types integration
 */
declare module 'datatables.net' {
	interface Options {
		/**
		 * Buttons extension options
		 */
		buttons?: boolean | ConfigButtons | ButtonsList;
	}

	interface Defaults {
		/**
		 * Buttons extension options
		 */
		buttons?: boolean | ConfigButtons | ButtonsList;
	}

	interface Language {
		/**
		 * Buttons language options
		 */
		buttons?: ConfigButtonsLanguage;
	}

	interface Feature {
		buttons?: ConfigButtons | ButtonsList;
	}

	interface Api<T> {
		/**
		 * Select a single button from the button instances attached to a
		 * DataTable.
		 *
		 * @param groupSelector Button group (instance) selector. Provides the
		 * ability to select a button from a specific instance of the Buttons
		 * class.
		 * @param buttonSelector Selector to obtain the button that should be
		 * acted upon.
		 */
		button: ApiButton<T>;

		buttons: ApiButtons<T>;
	}

	interface DataTablesStatic {
		/**
		 * Buttons class
		 */
		Buttons: typeof Buttons;

		/**
		 * FileServer.js's `saveAs` function. Only present when buttons.html5 is
		 * loaded.
		 *
		 * @param blob Data to save
		 * @param name File name to create
		 * @param opts Options
		 * @param popup Popup
		 */
		fileSave: (
			blob: string | Blob,
			name?: string,
			opts?: any,
			popup?: any
		) => void;
	}

	interface ExtButtons {
		[name: string]: ButtonConfig | ButtonFunction;
	}

	interface Context {
		_buttons: ContextButtons[];
	}

	interface ApiSelector {
		/** Options modifier used in this instance (if any) */
		buttonGroup?: GroupSelector;
	}

	/* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *
	 * Options
	 */

	interface ConfigButtonsLanguage {
		[key: string]: string | ConfigButtonsLanguage;
	}

	interface ApiButton<T> {
		(
			groupSelector?: GroupSelector,
			buttonSelector?: ButtonSelector
		): ApiButtonMethods<T>;
	}

	interface ApiButtonMethods<T> extends Api<T> {
		/**
		 * Get the action function for the selected button.
		 *
		 * @returns The action function for the selected button.
		 */
		action(): ButtonAction;

		/**
		 * Set the action function for the selected button.
		 *
		 * @param set the function that is to be triggered on an action.
		 * @returns DataTables Api for chaining
		 */
		action(set: ButtonAction): Api<any>;

		/**
		 * Get the active state for the selected button.
		 *
		 * @returns true if currently active, otherwise false.
		 */
		active(): boolean;

		/**
		 * Set the active state for the selected button.
		 *
		 * @returns DataTables API instance with the selected button in the
		 * result set, available for chaining further operations on the button.
		 */
		active(state: boolean): Api<any>;

		/**
		 * Create a new button, adding it to the selected button instance and
		 * inserting immediately into the document.
		 *
		 * @returns New DataTables API instance with the result set containing
		 * the newly created button. This means it is possible to immediately
		 * using the chaining API to manipulate the button.
		 */
		add(index: number | string, config: string | Buttons): Api<any>;

		/**
		 * Rebuild the buttons in the collection for the selected host button.
		 *
		 * @param buttons New buttons to use
		 */
		collectionRebuild(buttons: ButtonConfig);

		/**
		 * Disable the selected buttons.
		 *
		 * @returns DataTables API instance with the selected button in the
		 * result set, available for chaining further operations on the button.
		 */
		disable(): Api<any>;

		/**
		 * Set the enabled state for the selected button.
		 *
		 * @returns DataTables API instance with the selected button in the
		 * result set, available for chaining further operations on the button.
		 */
		enable(state?: boolean): Api<any>;

		/**
		 * Get a Dom object that contains a reference to the node for the
		 * selected button.
		 *
		 * @returns A Dom object that contains the node of the selected button
		 */
		node(): Dom;

		/**
		 * Show popover box for a button, allowing extra user input or
		 * information to be shown. This gives the ability to define your own
		 * content for display in context to the button.
		 *
		 * @param content The content to display in the popover. Can be `false`
		 *   to hide an existing popover.
		 * @param options Configuration object to control the specifics of the
		 *   popover.
		 */
		popover(
			content: HTMLElement | string | false,
			options: PopoverOptions
		): Api;

		/**
		 * Determine if a button is currently in the processing state or not.
		 *
		 * @returns true if the button is currently in its processing state,
		 * false otherwise.
		 */
		processing(): boolean;

		/**
		 * Set the processing state for the selected button.
		 *
		 * @returns DataTables API instance with the selected button in the
		 * result set, available for chaining further operations on the buttons.
		 */
		processing(set: boolean): Api<any>;

		/**
		 * Remove the selected button from the display. The button is destroyed
		 * and can no longer be used once removed.
		 *
		 * @returns DataTables API instance.
		 */
		remove(): Api<any>;

		/**
		 * Get the display text for the selected button
		 *
		 * @returns The current display string from the button.
		 */
		text(): string;

		/**
		 * Set the display text for the selected button
		 *
		 * @returns DataTables API instance with the selected button in the
		 * result set, available for chaining further operations on the buttons.
		 */
		text(title: string | FunctionButtonText): Api<any>;

		/**
		 * Programmatically trigger the action of the selected button.
		 *
		 * @returns DataTables API instance with the selected button in the
		 * result set, available for chaining further operations on the button.
		 */
		trigger(): Api<any>;

		/**
		 * Internal reference
		 *
		 * @ignore
		 */
		_groupSelector: GroupSelector;
	}

	interface ApiButtons<T> {
		(groupSelector?: any, buttonSelector?: any): ApiButtonsMethods<T>;

		/**
		 * Display / hide an information message to the end user to indicate
		 * that something has happened.
		 *
		 * @returns DataTables API instance for chaining.
		 */
		info(
			title: string | false,
			message?: string | HTMLElement,
			time?: number
		): Api<any>;

		/**
		 * Get meta information that is common to many different button types.
		 *
		 * @returns An object with properties which contain the filename,
		 * messageTop, messageBottom and title.
		 */
		exportInfo(
			options?: ButtonsApiExportInfoParameter
		): ButtonsApiExportInfoReturn;

		/**
		 * Obtain data from a DataTable that is suitable for exporting by saving
		 * into a file or copying to clipboard.
		 *
		 * @returns An object containing the data and metadata used for export.
		 */
		exportData(
			options?: ButtonsApiExportDataParameter
		): ButtonsApiExportDataReturn;
	}

	interface ApiButtonsMethods<T> extends Omit<Api<T>, 'trigger'> {
		/**
		 * Get the action function for the selected button.
		 *
		 * @returns DataTables API instance which contains the action functions
		 * for the selected buttons
		 */
		action(): Api<Array<ButtonAction>>;

		/**
		 * Set the action function for the selected button.
		 *
		 * @param set the function that is to be triggered on an action.
		 * @returns DataTables API instance with the selected buttons in the
		 * result set, available for chaining further operations on the buttons.
		 */
		action(set: ButtonAction): Api<Array<any>>;

		/**
		 * Get the active state for the selected button.
		 *
		 * @returns API instance which contains true if currently active,
		 * otherwise false for each selected button in the result set.
		 */
		active(): Api<Array<boolean>>;

		/**
		 * Set the active state for the selected button.
		 *
		 * @returns DataTables API instance with the selected buttons in the
		 * result set, available for chaining further operations on the buttons.
		 */
		active(state: boolean): Api<Array<any>>;

		/**
		 * Get a Dom instance that contains a reference to the button container
		 * instance.
		 */
		container(): Dom;

		/**
		 * Get a Dom instance that contains a reference to the button container
		 * instances.
		 *
		 * @returns Dom instance that contains the container elements for the
		 * selected button instances.
		 */
		containers(): Dom;

		/**
		 * Destroy the selected button instances, removing the container and all
		 * button elements from the document.
		 *
		 * @returns DataTables API instance.
		 */
		destroy(): Api<any>;

		/**
		 * Disable the selected buttons.
		 *
		 * @returns DataTables API instance with the selected buttons in the
		 * result set, available for chaining further operations on the buttons.
		 */
		disable(): Api<Array<any>>;

		/**
		 * Set the enabled state for the selected button.
		 *
		 * @returns DataTables API instance with the selected buttons in the
		 * result set, available for chaining further operations on the buttons.
		 */
		enable(state?: boolean): Api<Array<any>>;

		/**
		 * Get a Dom object that contains a reference to the node for the
		 * selected button.
		 *
		 * @returns A Dom object that contains the node of the selected button
		 */
		nodes(): Dom;

		/**
		 * Set the processing state for the selected button.
		 *
		 * @returns DataTables API instance with the selected buttons in the
		 * result set, available for chaining further operations on the buttons.
		 */
		processing(set: boolean): Api<any>;

		/**
		 * Remove the selected button from the display. The button is destroyed
		 * and can no longer be used once removed.
		 *
		 * @returns DataTables API instance.
		 */
		remove(): Api<any>;

		/**
		 * Get the display text for the selected button
		 *
		 * @returns The current display string from the button.
		 */
		text(): string;

		/**
		 * Set the display text for the selected button
		 *
		 * @returns DataTables API instance with the selected button in the
		 * result set, available for chaining further operations on the buttons.
		 */
		text(title: string | FunctionButtonText): Api<Array<string>>;

		/**
		 * Programmatically trigger the action of the selected button.
		 *
		 * @returns DataTables API instance with the selected button in the
		 * result set, available for chaining further operations on the button.
		 */
		trigger(): Api<Array<any>>;
	}

	/**
	 * List of all the button types - can be extended by external libraries
	 */
	export interface Buttons {
		/** Selected columns with individual buttons - toggle column visibility */
		columnsToggle: {
			extend: 'columnsToggle';
			columns?: ColumnSelector;
			columnText?: string;
		};

		/** Single button to toggle column visibility */
		columnToggle: {
			extend: 'columnToggle';
			columns?: ColumnSelector;
			columnText?: string;
		};

		/** Selected columns with individual buttons - set column visibility */
		columnsVisibility: {
			extend: 'columnsVisibility';
			columns?: ColumnSelector;
			columnText?: string;
			visibility: boolean;
		};

		/** Single button to set column visibility */
		columnVisibility: {
			extend: 'columnVisibility';
			columns?: ColumnSelector;
			columnText?: string;
			visibility: boolean;
		};

		/** Restore column visibility to what it was when the table loaded */
		colvisRestore: {
			extend: 'colvisRestore';
		};

		/** Set the column visibility for columns (both show and hide) */
		colvisGroup: {
			extend: 'colvisGroup';
			show: ColumnSelector;
			hide: ColumnSelector;
		};

		/** Copy table data to clipboard */
		copy: {
			extend: 'copy';
			exportOptions?: ButtonExportOptions;
			fieldSeparator?: string;
			fieldBoundary?: string;
			header?: boolean;
			footer?: boolean;
			title?: string;
			messageTop?: string;
			messageBottom?: string;
		};

		copyHtml5: Buttons['copy'];

		/** Create a CSV file with the table data */
		csv: {
			extend: 'csv';
			bom?: boolean;
			filename?: string;
			extension?: string;
			exportOptions?: ButtonExportOptions;
			fieldSeparator?: string;
			fieldBoundary?: string;
			escapeChar?: string;
			charset?: string | null;
			header?: boolean;
			footer?: boolean;
		};

		csvHtml5: Buttons['csv'];

		/** Create an Excel XLSX file with the table data */
		excel: {
			extend: 'excel';
			filename?: string;
			extension?: string;
			exportOptions?: ButtonExportOptions;
			header?: boolean;
			footer?: boolean;
			title?: string;
			messageTop?: string;
			messageBottom?: string;
			createEmptyCells?: boolean;
			autoFilter?: boolean;
			sheetName?: string;
			customize?:
				| null
				| ((win: Window, conf: Buttons['print'], dt: Api<any>) => void);
		};

		excelHtml5: Buttons['excel'];

		/** Construct a view of the table suitable for printing */
		print: {
			extend: 'print';
			title?: string;
			messageTop?: string;
			messageBottom?: string;
			exportOptions?: ButtonExportOptions;
			header?: boolean;
			footer?: boolean;
			autoPrint?: boolean;
			customScripts?: string[] | null;
			customize?:
				| null
				| ((xlsx: any, conf: Buttons['print'], dt: Api<any>) => void);
			customizeZip?:
				| null
				| ((zip: any, data: any, filename: any) => void);
		};

		/** Create a PDF file with the table data */
		pdf: {
			extend: 'pdf';
			title?: string;
			filename?: string;
			extension?: string;
			exportOptions?: ButtonExportOptions;
			orientation?: string;
			pageSize?: string;
			header?: true;
			footer?: true;
			messageTop?: string;
			messageBottom?: string;
			customize?:
				| null
				| ((doc: any, config: Buttons['pdf'], dt: Api<any>) => void);
			download?: 'download' | 'open';
		};

		pdfHtml5: Buttons['pdf'];

		/** A spacer to visually separate buttons (not a real button!) */
		space: {
			spacer: boolean;
			style: 'empty' | 'bar';
		};
	}
}

export interface ButtonsApiExportInfoParameter {
	extension?: ResolvableOption;
	filename?: ResolvableOption;
	messageBottom?: ResolvableOption;
	messageTop?: ResolvableOption;
	title?: ResolvableOption;

	/** @deprecated */
	message?: string | null;
}

interface ButtonsApiExportInfoReturn {
	filename: string;
	messageTop: string;
	messageBottom: string;
	title: string;
}

interface ButtonsApiExportDataParameter {
	rows?: any;
	columns?: any;
	modifier?: any;
	orthogonal?: string;
	stripHtml?: boolean;
	stripNewlines?: boolean;
	decodeEntities?: boolean;
	trim?: boolean;
	format?: any;
}

export interface ButtonsApiExportDataReturn {
	header: string[];
	headerStructure: HeaderStructure[][];
	footer: string[];
	footerStructure: HeaderStructure[][];
	body: string[][];
	columnTypes: string[];
}

interface DefaultsButtonsDom {
	button: ButtonDom;
	buttonContainer?: ElStruct;
	container: ElStruct;
	collection: {
		container: {
			className: string;
			content: ElStruct;
			tag: string;
		};
		button?: {
			active?: string;
			className?: string;
			disabled?: string;
			tag: string;
		};
		split?: SplitStruct;
	};
	popover?: {
		closeText?: string;
		closeClass?: string;
	},
	split: SplitStruct;
}

export interface SplitStruct {
	action: ElStruct;
	button?: ElStruct;
	dropdown: {
		align: string;
		className: string;
		splitAlignClass: string;
		tag: string;
		text?: string;
	};
	wrapper: ElStruct;
}

export interface ElStruct {
	className: string;
	tag: string;
	disabled?: string;
}

export interface ButtonDom extends ElStruct {
	active: string;
	disabled: string;
	dropClass: string;
	dropHtml: string;
	liner: ElStruct;
	spacer: ElStruct;
}

export interface ButtonConfig {
	[prop: string]: any;

	/**
	 * Action to take when the button is activated
	 */
	action?: ButtonAction;

	/**
	 * Button HTML attributes
	 */
	attr?: Record<string, string | number>;

	/**
	 * Ensure that any requirements have been satisfied before initialising a
	 * button
	 */
	available?: FunctionButtonAvailable;

	/**
	 * Indicate that the processing of the button is async and should be run
	 * after the amount of time given here.
	 */
	async?: number;

	/**
	 * Buttons for a collection.
	 */
	buttons?: ButtonsList;

	/**
	 * Set the class name for the button
	 */
	className?: string;

	/**
	 * Control the auto blurring of a button when it is clicked on. If not
	 * defined then it will blur automatically (i.e. same as if it were `true`).
	 */
	clickBlurs?: boolean;

	/**
	 * Function that is called when the button is destroyed
	 */
	destroy?: FunctionButtonInit;

	/**
	 * Flag to indicate that the button is being destroyed
	 *
	 * @ignore
	 */
	destroying?: boolean;

	/**
	 * Indicate if a drop icon should be shown in the button
	 */
	dropIcon?: boolean;

	/**
	 * Set a button's initial enabled state
	 */
	enabled?: boolean;

	/**
	 * Define which button type the button should be based on
	 */
	extend?: string;

	/**
	 * Content to display in this button's slot. No actions or anything else
	 * will be performed. It is suggested you use a `spacer` instead.
	 *
	 * @deprecated
	 */
	html?: string;

	/**
	 * Define spacer button style
	 */
	style?: string;

	/**
	 * Initialisation function that can be used to add events specific to this
	 * button
	 */
	init?: FunctionButtonInit;

	/**
	 * Define an activation key for a button
	 */
	key?: string | ButtonKey;

	/**
	 * Set a name for each selection
	 */
	name?: string;

	/**
	 * Unique namespace for every button
	 */
	namespace?: string;

	/**
	 * Parent configuration object - Internal only
	 *
	 * @ignore
	 */
	parent?: ButtonConfig;

	/**
	 * Buttons to go at the end of a collection
	 */
	prefixButtons?: ButtonsList;

	/**
	 * Buttons to go at the end of a collection
	 */
	postfixButtons?: ButtonsList;

	/**
	 * Indicate that the button is a spacer - uses a simplified DOM
	 */
	spacer?: boolean;

	/**
	 * Split buttons
	 */
	split?: ButtonsList;

	/**
	 * Override for the element type to create. If not specified will use that
	 * defined by the `dom` structure in `defaults`.
	 */
	tag?: string;

	/**
	 * The text to show in the button
	 */
	text?: string | FunctionButtonText;

	/**
	 * Button 'title' attribute text
	 */
	titleAttr?: string;

	/**
	 * Internal reference to a host collection
	 *
	 * @ignore
	 */
	_collection?: Dom;
}

export interface ButtonSettings {
	buttons: ButtonSettings[];
	collection: Dom | null;
	conf: ButtonConfig;
	disabled: boolean;
	inserter: Dom;
	inSplit: boolean;
	inCollection: boolean;
	isCollection: boolean;
	isSplit: boolean;
	node: Dom;
	nodeChild: HTMLElement | null;
	textNode: Dom | null;
}

export interface ButtonsKeyboardEvent extends KeyboardEvent {
	_buttonsHandled?: boolean;
}

interface ButtonKey {
	key?: string;
	shiftKey?: boolean;
	altKey?: boolean;
	ctrlKey?: boolean;
	metaKey?: boolean;
}

/**
 * A function that will be executed upon creation of the buttons.
 */
export type FunctionButton = (dt: Api, conf: ButtonConfig) => ButtonConfig;

export type FunctionButtonText = (dt: Api, node: Dom, config: any) => string;

type FunctionButtonAvailable = (dt: Api, config: any) => boolean;

type FunctionButtonInit = (this: any, dt: Api, node: Dom, config: any) => void;

export type ButtonAction = (
	this: any, // ApiButtonMethods<T>, TODO
	e: MouseEvent,
	dt: Api,
	node: Dom,
	config: ButtonConfig,
	callback: () => void
) => void;

type FunctionButtonCustomize = (win: Window | string) => void;

interface CollectionOptions {
	action?: ButtonAction;
	align?: 'button-left' | 'button-right' | 'container' | 'dt-container';
	autoClose?: boolean;
	background?: boolean;
	backgroundClassName?: string;
	buttons: ButtonsList;
	className?: string;
	collectionLayout?: string;
	collectionTitle?: string;
	dropup?: boolean;
	fade?: number;
	popoverTitle?: string;
	postfixButtons?: ButtonsList;
	prefixButtons?: ButtonsList;
	span?: null | 'container' | 'dt-container';
}

export interface ButtonFunction {
	(dt: Api, conf: ButtonConfig): string | ButtonConfig | undefined;
}

export interface ButtonObject extends ButtonConfig {}

export interface CollectionButtons {
	/** Collection button */
	collection: {
		extend?: 'collection';
	};

	/** A collection of column visibility buttons */
	colvis: {
		extend?: 'colvis';
		columns?: ColumnSelector;
		columnText?: string;
	};

	/** Set the table's paging length */
	pageLength: {
		extend?: 'pageLength';
	};

	/** Split buttons */
	split: {};
}

export type ButtonTypes =
	| ButtonConfig
	| keyof Buttons
	| (Buttons[keyof Buttons] | ButtonConfig)
	| keyof CollectionButtons
	| (CollectionButtons[keyof CollectionButtons] | CollectionOptions)
	| FunctionButton;

export type ButtonsList = Array<ButtonTypes>;

export type ButtonSelectorTypes = string | number | JQuery | Dom;

export interface ButtonExportOptions {
	rows?: any;
	columns?: ColumnSelector;
	customizeData?: FunctionButtonCustomizeData;
	modifier?: any;
	orthogonal?: string;
	stripHtml?: boolean;
	stripNewlines?: boolean;
	decodeEntities?: boolean;
	trim?: boolean;
	format?: {
		header?: ButtonHeaderFormatter;
		footer?: ButtonHeaderFormatter;
		body?: ButtonBodyFormatter;
	};
}

export type ButtonHeaderFormatter = (
	str: string,
	idx: number,
	el: HTMLElement
) => string;

export type ButtonBodyFormatter = (
	str: string,
	row: number,
	column: number,
	el: HTMLElement
) => string;

export type FunctionButtonCustomizeData = (
	content: ButtonsApiExportDataReturn
) => void;

type FunctionButtonColvisColumnText = (
	dt: Api<any>,
	i: number,
	title: string
) => string;

type FunctionButtonCustomizeZip = (
	zip: any,
	data: ButtonsApiExportDataReturn,
	filename: string
) => void;

export interface DefaultsButtons {
	name: string;
	tabIndex: number;
	buttons: ButtonsList;
	dom: DefaultsButtonsDom;

	/**
	 * Used for styling integration callback for DOM manipulation
	 *
	 * @param config
	 * @param inserter
	 * @param inCollection
	 * @returns
	 * @internal
	 */
	buttonCreated?: (
		config: ButtonConfig,
		inserter: Dom,
		inCollection: boolean
	) => Dom;
}

export interface ConfigButtons extends Partial<DefaultsButtons> {}

export interface SettingsButtons {
	dt: Api;
	buttons: ButtonSettings[];
	listenKeys: string;
	namespace: string;
}

export interface DomButtons {
	container: Dom;
}

export type EntityDecoder = (str: string) => string;

export interface PopoverOptions {
	align:
		| 'button-left'
		| 'button-right'
		| 'dt-container'
		| 'split-left'
		| 'split-right'
		| 'container';
	autoClose: boolean;
	background: boolean;
	backgroundClassName: string;
	backgroundHost: HTMLElement;
	closeButton: boolean;
	containerClassName: string;
	contentClassName: string;
	collectionLayout: string;
	collectionTitle: string;
	dropup: boolean;
	fade: number;
	popoverTitle: string;
	rightAlignClassName: string;
	sort: boolean;
	span: string;
	splitAlignClass: string;
	tag: string;
}

export interface StripOptions {
	decodeEntities?: boolean;
	escapeExcelFormula?: boolean;
	trim?: boolean;
	stripHtml?: boolean;
	stripNewlines?: boolean;
}

export type GroupSelector =
	| number
	| string
	| Array<number | string>
	| Dom
	| Node
	| null;

export type ButtonSelector =
	| null
	| number
	| string
	| Node
	| Dom
	| JQuery
	| Array<null | number | string | Node | Dom | JQuery>;

export interface ContextButtons {
	inst: Buttons;
	name: string;
}

export interface SelectedButtons {
	inst: Buttons;
	node: Dom;
}

export interface SelectListButtons {
	node: Dom;
	name?: string;
	idx: string;
}

export type ResolvableOption =
	| null
	| undefined
	| string
	| ((config: ButtonConfig, dt: Api) => string);
