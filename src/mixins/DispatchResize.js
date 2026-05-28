export default function() {
  // @vue/component
  return {
    methods: {
      dispatchResize() {
        jglib.callResizeEvent()
      }
    }
  }
}
