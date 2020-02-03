import Vue from 'vue'

export default () => {
    Vue.filter('uppercase', function (value) {
        if (value) {
            return value.toUpperCase();
        } else {
            return ""
        }
    });
}