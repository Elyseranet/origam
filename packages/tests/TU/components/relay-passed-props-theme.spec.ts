/* #1862 — a theme set on a CHILD component reaches it when a composite relays its props.
   filterPropsOf / filterProps hand the child Vue's unset-boolean `false` and the
   parent's withDefaults; the child counts them as written by the developer and
   its theme no longer applies. The check reads the child's resolved props
   (never getComputedStyle on a var()). */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createOrigam } from '@origam/origam'

import OrigamTextField from '@origam/components/TextField/OrigamTextField.vue'
import OrigamPasswordField from '@origam/components/PasswordField/OrigamPasswordField.vue'
import OrigamTextareaField from '@origam/components/TextareaField/OrigamTextareaField.vue'
import OrigamSelect from '@origam/components/Select/OrigamSelect.vue'
import OrigamNumberField from '@origam/components/NumberField/OrigamNumberField.vue'
import OrigamBtn from '@origam/components/Btn/OrigamBtn.vue'
import OrigamMenu from '@origam/components/Menu/OrigamMenu.vue'
import OrigamDialog from '@origam/components/Dialog/OrigamDialog.vue'
import OrigamTooltip from '@origam/components/Tooltip/OrigamTooltip.vue'
import OrigamSnackbar from '@origam/components/Snackbar/OrigamSnackbar.vue'
import OrigamSwitch from '@origam/components/Switch/OrigamSwitch.vue'
import OrigamChipGroup from '@origam/components/Chip/OrigamChipGroup.vue'
import OrigamInput from '@origam/components/Input/OrigamInput.vue'
import OrigamField from '@origam/components/Field/OrigamField.vue'
import OrigamProgress from '@origam/components/Progress/OrigamProgress.vue'
import OrigamOverlay from '@origam/components/Overlay/OrigamOverlay.vue'
import OrigamCard from '@origam/components/Card/OrigamCard.vue'
import OrigamSelectionControl from '@origam/components/SelectionControl/OrigamSelectionControl.vue'
import OrigamSlideGroup from '@origam/components/Slide/OrigamSlideGroup.vue'
import OrigamContextualMenu from '@origam/components/ContextualMenu/OrigamContextualMenu.vue'
import OrigamDialogConfirmation from '@origam/components/Dialog/OrigamDialogConfirmation.vue'
import OrigamFileField from '@origam/components/FileField/OrigamFileField.vue'
import OrigamColorPickerField from '@origam/components/ColorPickerField/OrigamColorPickerField.vue'
import OrigamDatePickerField from '@origam/components/DatePickerField/OrigamDatePickerField.vue'
import OrigamSliderField from '@origam/components/SliderField/OrigamSliderField.vue'
import OrigamRatingField from '@origam/components/RatingField/OrigamRatingField.vue'
import OrigamRatingFieldItem from '@origam/components/RatingField/OrigamRatingFieldItem.vue'
import OrigamOtpInputField from '@origam/components/OtpInputField/OrigamOtpInputField.vue'
import OrigamAppBar from '@origam/components/App/OrigamAppBar.vue'
import OrigamToolbar from '@origam/components/Toolbar/OrigamToolbar.vue'
import OrigamCarousel from '@origam/components/Carousel/OrigamCarousel.vue'
import OrigamWindow from '@origam/components/Window/OrigamWindow.vue'
import OrigamColorPicker from '@origam/components/ColorPicker/OrigamColorPicker.vue'
import OrigamDatePicker from '@origam/components/DatePicker/OrigamDatePicker.vue'
import OrigamPicker from '@origam/components/Picker/OrigamPicker.vue'
import OrigamSheet from '@origam/components/Sheet/OrigamSheet.vue'
import OrigamProgressCmp from '@origam/components/Progress/OrigamProgress.vue'
import OrigamProgressLinear from '@origam/components/Progress/OrigamProgressLinear.vue'
import OrigamLabel from '@origam/components/Label/OrigamLabel.vue'
import OrigamDataTable from '@origam/components/DataTable/OrigamDataTable.vue'
import OrigamTable from '@origam/components/Table/OrigamTable.vue'
import OrigamDataTableHeaders from '@origam/components/DataTable/OrigamDataTableHeaders.vue'
import OrigamDataTableFooter from '@origam/components/DataTable/OrigamDataTableFooter.vue'
import type { IOrigamTheme } from '@origam/interfaces'

type TCase = [string, any, any, string, string, unknown, unknown, Record<string, unknown>?]

const DT = { items: [{ a: 1 }], headers: [{ key: 'a', title: 'A' }] }

/* label, parent, child, child tag, key, themed value, explicit value, parent props */
const CASES: TCase[] = [
    ['TextField > Input', OrigamTextField, OrigamInput, 'origam-input', 'hideDetails', true, false],
    ['TextField > Input density', OrigamTextField, OrigamInput, 'origam-input', 'density', 'comfortable', 'compact'],
    ['TextField > Field', OrigamTextField, OrigamField, 'origam-field', 'singleLine', true, false],
    ['PasswordField > Input', OrigamPasswordField, OrigamInput, 'origam-input', 'hideDetails', true, false],
    ['PasswordField > Field', OrigamPasswordField, OrigamField, 'origam-field', 'singleLine', true, false],
    ['TextareaField > Input', OrigamTextareaField, OrigamInput, 'origam-input', 'hideDetails', true, false],
    ['TextareaField > Field', OrigamTextareaField, OrigamField, 'origam-field', 'singleLine', true, false],
    ['Select > TextField', OrigamSelect, OrigamTextField, 'origam-text-field', 'persistentCounter', true, false, { items: ['a'] }],
    ['NumberField > TextField', OrigamNumberField, OrigamTextField, 'origam-text-field', 'persistentPlaceholder', true, false],
    ['Btn > Progress', OrigamBtn, OrigamProgress, 'origam-progress', 'bgColor', 'primary', 'danger', { loading: true }],
    ['Menu > Overlay', OrigamMenu, OrigamOverlay, 'origam-overlay', 'persistent', true, false, { modelValue: true }],
    ['Dialog > Overlay', OrigamDialog, OrigamOverlay, 'origam-overlay', 'persistent', true, false],
    ['Dialog > Card', OrigamDialog, OrigamCard, 'origam-card', 'flat', true, false, { modelValue: true }],
    ['Tooltip > Overlay', OrigamTooltip, OrigamOverlay, 'origam-overlay', 'noClickAnimation', true, false, { text: 'x' }],
    ['Snackbar > Overlay', OrigamSnackbar, OrigamOverlay, 'origam-overlay', 'absolute', true, false, { modelValue: true }],
    ['Switch > Input', OrigamSwitch, OrigamInput, 'origam-input', 'hideDetails', true, false],
    ['Switch > SelectionControl', OrigamSwitch, OrigamSelectionControl, 'origam-selection-control', 'ripple', true, false],
    ['ContextualMenu > Menu', OrigamContextualMenu, OrigamMenu, 'origam-menu', 'persistent', true, false],
    ['DialogConfirmation > Dialog', OrigamDialogConfirmation, OrigamDialog, 'origam-dialog', 'persistent', true, false],
    ['FileField > Input', OrigamFileField, OrigamInput, 'origam-input', 'hideDetails', true, false],
    ['FileField > Field', OrigamFileField, OrigamField, 'origam-field', 'singleLine', true, false],
    ['ColorPickerField > TextField', OrigamColorPickerField, OrigamTextField, 'origam-text-field', 'persistentCounter', true, false],
    ['DatePickerField > TextField', OrigamDatePickerField, OrigamTextField, 'origam-text-field', 'persistentCounter', true, false],
    ['SliderField > Input', OrigamSliderField, OrigamInput, 'origam-input', 'hideDetails', true, false],
    ['RatingField > Input', OrigamRatingField, OrigamInput, 'origam-input', 'hideDetails', true, false],
    ['RatingFieldItem > Btn', OrigamRatingFieldItem, OrigamBtn, 'origam-btn', 'color', 'primary', 'danger'],
    ['OtpInputField > Field', OrigamOtpInputField, OrigamField, 'origam-field', 'singleLine', true, false],
    ['Carousel > Window', OrigamCarousel, OrigamWindow, 'origam-window', 'touch', true, false],
    ['ColorPicker > Picker', OrigamColorPicker, OrigamPicker, 'origam-picker', 'swipeable', true, false],
    ['DatePicker > Picker', OrigamDatePicker, OrigamPicker, 'origam-picker', 'swipeable', true, false],
    ['Picker > Sheet', OrigamPicker, OrigamSheet, 'origam-sheet', 'swipeable', true, false],
    ['Progress > Linear', OrigamProgressCmp, OrigamProgressLinear, 'origam-progress-linear', 'striped', true, false],
    ['Field > Label', OrigamField, OrigamLabel, 'origam-label', 'required', true, false, { label: 'x' }],
    ['SelectionControl > Label', OrigamSelectionControl, OrigamLabel, 'origam-label', 'required', true, false, { label: 'x' }],
    ['DataTable > Table', OrigamDataTable, OrigamTable, 'origam-table', 'fixedHeader', true, false, DT],
    ['DataTable > Headers', OrigamDataTable, OrigamDataTableHeaders, 'origam-data-table-headers', 'sticky', true, false, DT],
    ['DataTable > Footer', OrigamDataTable, OrigamDataTableFooter, 'origam-data-table-footer', 'color', 'primary', 'danger', DT],
    ['ChipGroup > SlideGroup', OrigamChipGroup, OrigamSlideGroup, 'origam-slide-group', 'showArrows', true, false]
]

const mountWith = async (parent: any, childTag: string, key: string, themed: unknown, props: Record<string, unknown>) => {
    const theme = { name: 'relay-theme', mode: 'light', components: { [childTag]: { [key]: themed } }, vars: {} } as IOrigamTheme
    const origam = createOrigam({ themes: [theme] })
    origam._defaultsRef.value = origam._activeDefaultsFor('relay-theme', 'light')
    const wrapper = mount(parent, { attachTo: document.body, global: { plugins: [origam] }, props })
    for (let i = 0; i < 4; i++) await nextTick()
    return wrapper
}

describe.each(CASES)('relay keeps the child theme (#1862) — %s', (_label, parent, child, tag, key, themed, explicit, parentProps = {}) => {
    it(`themed ${key} reaches the child`, async () => {
        const wrapper = await mountWith(parent, tag, key, themed, parentProps)
        const found = wrapper.findAllComponents(child)
        expect(found.length).toBeGreaterThan(0)
        expect(found[0].props(key)).toEqual(themed)
        wrapper.unmount()
    })

    it(`${key} written on the parent still wins over the child theme`, async () => {
        const wrapper = await mountWith(parent, tag, key, themed, { ...parentProps, [key]: explicit })
        expect(wrapper.findAllComponents(child)[0].props(key)).toEqual(explicit)
        wrapper.unmount()
    })
})

/* AppBar is the deliberate exception (owner decision, 2026-12-09): a theme on
   `origam-toolbar` styles standalone toolbars, never the one inside an app bar. */
describe('AppBar keeps its toolbar out of the toolbar theme (#1862)', () => {
    it('a themed origam-toolbar bgColor does not reach the AppBar toolbar', async () => {
        const wrapper = await mountWith(OrigamAppBar, 'origam-toolbar', 'bgColor', 'primary', {})
        expect(wrapper.findComponent(OrigamToolbar).props('bgColor')).not.toEqual('primary')
        wrapper.unmount()
    })

    it('bgColor written on the AppBar still reaches its toolbar', async () => {
        const wrapper = await mountWith(OrigamAppBar, 'origam-toolbar', 'bgColor', 'primary', { bgColor: 'danger' })
        expect(wrapper.findComponent(OrigamToolbar).props('bgColor')).toEqual('danger')
        wrapper.unmount()
    })
})
