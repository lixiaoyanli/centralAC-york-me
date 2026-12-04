import Vue from 'vue';
import {
  Toast,
  Dialog,
  Popup,
  Slider,
  NavBar,
  Icon,
  Collapse,
  CollapseItem,
  Picker,
  Switch,
  Button,
  Circle,
  Popover,
  Cell,
  DatetimePicker,
  Radio,
  RadioGroup,
  SwipeCell,
  Checkbox,
  Field,
  Swipe,
  SwipeItem,
  Tabs,
  Tab,
  Form,
  CellGroup,
} from 'vant';

Dialog.setDefaultOptions({
  showCancelButton: true,
  closeOnClickOverlay: false,
  confirmButtonText: '确定',
  confirmButtonColor: '#13BDC0',
  cancelButtonText: '取消',
  cancelButtonColor: '#666666',
});

Vue.use(Toast);
Vue.use(Dialog);
Vue.use(Popup);
Vue.use(Slider);
Vue.use(NavBar);
Vue.use(Icon);
Vue.use(CollapseItem);
Vue.use(Collapse);
Vue.use(Picker);
Vue.use(Switch);
Vue.use(Button);
Vue.use(Circle);
Vue.use(Popover);
Vue.use(Cell);
Vue.use(DatetimePicker);
Vue.use(Radio);
Vue.use(RadioGroup);
Vue.use(SwipeCell);
Vue.use(Checkbox);
Vue.use(Field);
Vue.use(Swipe);
Vue.use(SwipeItem);
Vue.use(Tabs);
Vue.use(Tab);
Vue.use(Form);
Vue.use(CellGroup);
