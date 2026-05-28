<template>
  <div>
    <div class="uiframe_tlt_pnl_line overflow-hidden">
      <div class="text-left">
        <h3 class="uiframe_tlt_pnl">Form Comp A</h3>
      </div>
      <div class="text-right mt-3">
        <button type="button" class="uiframe_btn btn_pg_clr2">Button</button>
      </div>
    </div>
    <div class="uiframe_cont text-left">
      <div class="item flex flex-wrap">
        <div class="w-full mt-4 lg:w-1/2 xl:w-1/2">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-1/3 xl:w-1/3">
              <label class="uiframe_lbl text-left w-full pl-4 lg:uiframe_lbl_w xl:w-auto">
                <span class="icon_lbl">lb1</span>
              </label>
            </div>
            <div class="w-full lg:w-1/3 xl:w-2/3">
              <input type="text" class="uiframe_txt w-full lg:uiframe_txt_w">
            </div>
          </div>
        </div>
        <div class="w-full mt-4 lg:w-1/2 xl:w-1/2">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-1/3 xl:w-1/3">
              <label class="uiframe_lbl text-left w-full pl-4 lg:uiframe_lbl_w xl:w-auto">
                <span class="icon_lbl">lb2</span>
              </label>
            </div>
            <div class="w-full lg:w-1/3 xl:w-2/3">
              <input type="password" class="uiframe_txt w-full lg:uiframe_txt_w">
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FormCompA'
}
</script>

<style scoped>
</style>
