// Interactive V2.0.1 Analysis Blog (#v2/blog)
const BLOG_DATA = {"grid":[0,5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95,100,105,110,115,120,125,130,135,140,145,150,155,160,165,170,175,180,185,190,195,200,205,210,215,220,225,230,235,240,245,250,255,260,265,270,275,280,285,290,295,300],"languages":[{"key":"rust","label":"Rust","n":9,"avg_files":36.1,"med_files":31,"avg_loc":1344},{"key":"java","label":"Java","n":9,"avg_files":48.8,"med_files":28,"avg_loc":2439},{"key":"c++","label":"C++","n":7,"avg_files":43.6,"med_files":26,"avg_loc":1927},{"key":"typescript","label":"TypeScript","n":21,"avg_files":41.0,"med_files":33,"avg_loc":3451},{"key":"python","label":"Python","n":14,"avg_files":31.9,"med_files":28.0,"avg_loc":2530},{"key":"c","label":"C","n":10,"avg_files":27.7,"med_files":13.0,"avg_loc":1954},{"key":"go","label":"Go","n":10,"avg_files":45.4,"med_files":40.5,"avg_loc":2792}],"models":[{"id":"Claude Opus 5.6 (xhigh)","slug":"claude-opus-5.6_xhigh","model":"Claude Opus 5.6","effort":"xhigh","mean_pct":37.92,"sd_pct":0.72,"cost":4.59,"steps_med":33,"steps_mean":38.4,"steps_p90":68,"steps_pass_med":31,"steps_fail_med":35,"reas_per_step":687,"avg_edits":17.0,"avg_tests":8.6,"loc_per_edit":148.4,"kde":[4.647,5.822,9.07,13.598,18.235,21.691,22.919,21.533,18.085,13.868,10.218,7.782,6.365,5.395,4.503,3.684,3.05,2.603,2.226,1.821,1.395,1.02,0.74,0.546,0.409,0.316,0.258,0.21,0.154,0.093,0.044,0.016,0.005,0.001,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],"ecdf":[0.0,0.0,1.7,6.2,15.8,27.9,42.1,57.1,69.2,76.7,80.0,81.7,84.6,88.8,91.2,92.5,93.8,95.0,95.8,97.9,98.3,98.8,98.8,99.2,99.6,99.6,99.6,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0],"langs":{"rust":85.2,"java":59.3,"c++":33.3,"typescript":34.9,"python":26.2,"c":13.3,"go":26.7},"cmd_per_step":2.48,"multi_cmd_pct":59.6,"read_pct":67.5,"edit_pct":16.7,"test_pct":10.3,"other_pct":5.5,"first_edit_pct":16.7,"avg_cycles":9.7,"verify_last_pct":45.0,"pass_if_verify":26.9,"pass_if_noverify":47.0,"pass1_pct":37.92,"pass3_pct":43.75,"all3_pct":31.25},{"id":"Claude Opus 5.5 (xhigh)","slug":"claude-opus-5.5_xhigh","model":"Claude Opus 5.5","effort":"xhigh","mean_pct":37.08,"sd_pct":1.91,"cost":11.11,"steps_med":142,"steps_mean":156.4,"steps_p90":277,"steps_pass_med":130,"steps_fail_med":150,"reas_per_step":381,"avg_edits":36.5,"avg_tests":13.2,"loc_per_edit":82.6,"kde":[0.655,0.681,0.758,0.881,1.044,1.239,1.455,1.684,1.916,2.146,2.371,2.59,2.807,3.026,3.253,3.494,3.751,4.026,4.317,4.617,4.919,5.212,5.483,5.722,5.915,6.051,6.122,6.123,6.052,5.91,5.704,5.444,5.141,4.809,4.461,4.111,3.769,3.447,3.15,2.886,2.657,2.464,2.309,2.19,2.105,2.051,2.024,2.02,2.034,2.062,2.098,2.137,2.175,2.206,2.223,2.221,2.194,2.137,2.048,1.926,1.774],"ecdf":[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.4,2.1,3.8,6.7,7.9,8.8,10.0,11.7,12.9,14.2,15.4,17.1,18.8,22.1,25.4,27.9,30.0,33.8,36.2,40.8,44.6,48.3,52.9,56.2,59.6,62.9,65.4,66.7,67.5,70.8,71.7,73.3,75.0,75.8,76.7,77.5,77.9,78.8,80.0,80.4,81.2,82.9,83.8,84.2,85.0,86.2,87.9,89.6,90.0,91.7,92.5,93.3,93.8,100.0],"langs":{"rust":88.9,"java":59.3,"c++":28.6,"typescript":38.1,"python":19.0,"c":20.0,"go":16.7},"cmd_per_step":1.07,"multi_cmd_pct":5.1,"read_pct":68.9,"edit_pct":19.2,"test_pct":9.1,"other_pct":2.9,"first_edit_pct":14.8,"avg_cycles":14.7,"verify_last_pct":56.7,"pass_if_verify":31.6,"pass_if_noverify":44.2,"pass1_pct":37.08,"pass3_pct":42.5,"all3_pct":31.25},{"id":"Gemini 4 Neon (high)","slug":"gemini-4-neon_high","model":"Gemini 4 Neon","effort":"high","mean_pct":36.25,"sd_pct":1.25,"cost":3.49,"steps_med":78,"steps_mean":80.2,"steps_p90":122,"steps_pass_med":73,"steps_fail_med":79,"reas_per_step":660,"avg_edits":11.3,"avg_tests":10.0,"loc_per_edit":216.4,"kde":[0.131,0.191,0.382,0.735,1.273,2.013,2.973,4.198,5.72,7.5,9.377,11.111,12.494,13.43,13.926,14.014,13.69,12.936,11.786,10.368,8.878,7.505,6.366,5.473,4.76,4.13,3.514,2.904,2.335,1.839,1.416,1.048,0.726,0.457,0.256,0.126,0.054,0.02,0.006,0.002,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],"ecdf":[0.0,0.0,0.0,0.0,0.0,0.0,2.1,3.8,5.0,6.7,11.7,18.3,25.4,32.9,39.2,47.5,54.6,62.1,69.6,75.0,78.8,82.9,86.7,87.5,89.6,92.9,95.8,96.2,97.1,97.9,99.2,99.6,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0],"langs":{"rust":96.3,"java":44.4,"c++":52.4,"typescript":27.0,"python":23.8,"c":23.3,"go":13.3},"cmd_per_step":1.0,"multi_cmd_pct":0.0,"read_pct":69.6,"edit_pct":12.0,"test_pct":14.4,"other_pct":4.0,"first_edit_pct":63.6,"avg_cycles":5.7,"verify_last_pct":77.9,"pass_if_verify":34.2,"pass_if_noverify":43.4,"pass1_pct":36.25,"pass3_pct":41.25,"all3_pct":30.0},{"id":"DeepSeek-V4.1-Flash (high)","slug":"deepseek-v4.1-flash_high","model":"DeepSeek-V4.1-Flash","effort":"high","mean_pct":35.83,"sd_pct":1.44,"cost":0.41,"steps_med":121,"steps_mean":135.9,"steps_p90":226,"steps_pass_med":104.0,"steps_fail_med":137.5,"reas_per_step":585,"avg_edits":38.1,"avg_tests":17.6,"loc_per_edit":59.8,"kde":[1.117,1.151,1.254,1.421,1.644,1.916,2.225,2.562,2.915,3.275,3.633,3.98,4.311,4.62,4.904,5.158,5.38,5.566,5.713,5.822,5.891,5.922,5.92,5.886,5.827,5.746,5.646,5.527,5.388,5.228,5.043,4.834,4.601,4.349,4.082,3.81,3.54,3.282,3.041,2.822,2.625,2.448,2.288,2.14,1.998,1.858,1.719,1.58,1.444,1.315,1.199,1.102,1.027,0.976,0.949,0.942,0.949,0.961,0.968,0.963,0.939],"ecdf":[0.0,0.0,0.0,0.0,0.0,0.8,2.1,2.9,4.2,5.8,7.1,10.4,12.9,15.4,17.1,20.0,22.9,25.8,28.7,32.1,34.6,39.2,43.3,46.2,49.6,51.7,53.3,56.2,58.3,61.7,65.0,67.9,71.7,75.0,76.2,77.5,77.9,80.0,83.3,83.3,83.3,84.2,85.4,86.7,88.8,89.6,90.4,92.1,92.1,92.9,93.3,94.2,94.2,94.2,94.2,94.2,94.6,94.6,94.6,94.6,100.0],"langs":{"rust":77.8,"java":48.1,"c++":42.9,"typescript":30.2,"python":21.4,"c":33.3,"go":16.7},"cmd_per_step":1.05,"multi_cmd_pct":2.9,"read_pct":62.7,"edit_pct":16.6,"test_pct":14.3,"other_pct":6.4,"first_edit_pct":29.0,"avg_cycles":15.0,"verify_last_pct":73.3,"pass_if_verify":34.1,"pass_if_noverify":40.6,"pass1_pct":35.83,"pass3_pct":41.25,"all3_pct":28.75},{"id":"Claude Opus 5.6 (medium)","slug":"claude-opus-5.6_medium","model":"Claude Opus 5.6","effort":"medium","mean_pct":35.42,"sd_pct":1.44,"cost":2.17,"steps_med":17,"steps_mean":19.4,"steps_p90":33,"steps_pass_med":15,"steps_fail_med":18,"reas_per_step":487,"avg_edits":8.1,"avg_tests":5.5,"loc_per_edit":260.8,"kde":[19.816,22.624,28.595,32.651,31.55,25.994,18.885,12.557,7.82,4.583,2.523,1.302,0.62,0.262,0.093,0.026,0.006,0.001,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],"ecdf":[0.0,0.0,14.2,39.2,65.0,79.2,86.7,93.3,97.5,98.3,99.2,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0],"langs":{"rust":81.5,"java":59.3,"c++":33.3,"typescript":33.3,"python":21.4,"c":13.3,"go":20.0},"cmd_per_step":3.21,"multi_cmd_pct":67.8,"read_pct":65.1,"edit_pct":11.8,"test_pct":9.2,"other_pct":13.8,"first_edit_pct":23.1,"avg_cycles":5.6,"verify_last_pct":61.2,"pass_if_verify":31.3,"pass_if_noverify":41.9,"pass1_pct":35.42,"pass3_pct":40.0,"all3_pct":30.0},{"id":"GPT-6.3 Astra (medium)","slug":"gpt-6.3-astra_medium","model":"GPT-6.3 Astra","effort":"medium","mean_pct":33.75,"sd_pct":1.25,"cost":3.78,"steps_med":49,"steps_mean":62.2,"steps_p90":91,"steps_pass_med":42,"steps_fail_med":56,"reas_per_step":46,"avg_edits":11.0,"avg_tests":6.9,"loc_per_edit":124.5,"kde":[5.497,5.787,6.593,7.751,9.06,10.335,11.432,12.246,12.703,12.769,12.468,11.879,11.111,10.262,9.388,8.496,7.572,6.61,5.632,4.687,3.832,3.105,2.516,2.047,1.668,1.355,1.089,0.867,0.687,0.545,0.437,0.354,0.29,0.236,0.189,0.146,0.107,0.073,0.045,0.026,0.013,0.006,0.003,0.001,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.001,0.003,0.007,0.015,0.027,0.045,0.067,0.089,0.105,0.111],"ecdf":[0.0,0.0,1.2,4.6,12.5,17.5,23.3,26.7,34.6,46.7,52.1,57.5,63.7,67.5,73.8,76.7,82.1,86.7,89.6,91.2,92.5,94.2,94.2,96.2,96.2,97.9,97.9,98.3,98.3,98.8,99.2,99.2,99.2,99.2,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,100.0],"langs":{"rust":77.8,"java":44.4,"c++":42.9,"typescript":28.6,"python":26.2,"c":23.3,"go":10.0},"cmd_per_step":1.0,"multi_cmd_pct":0.0,"read_pct":76.5,"edit_pct":14.7,"test_pct":8.4,"other_pct":0.5,"first_edit_pct":15.5,"avg_cycles":5.4,"verify_last_pct":59.6,"pass_if_verify":27.3,"pass_if_noverify":43.3,"pass1_pct":33.75,"pass3_pct":36.25,"all3_pct":30.0},{"id":"Claude Opus 5.5 (medium)","slug":"claude-opus-5.5_medium","model":"Claude Opus 5.5","effort":"medium","mean_pct":33.33,"sd_pct":3.15,"cost":3.4,"steps_med":67,"steps_mean":81.4,"steps_p90":151,"steps_pass_med":60.5,"steps_fail_med":73.0,"reas_per_step":151,"avg_edits":21.5,"avg_tests":7.4,"loc_per_edit":105.0,"kde":[4.059,4.147,4.403,4.801,5.309,5.887,6.498,7.108,7.683,8.191,8.6,8.876,8.991,8.929,8.688,8.286,7.76,7.154,6.518,5.897,5.324,4.823,4.403,4.064,3.796,3.586,3.417,3.27,3.13,2.984,2.824,2.648,2.457,2.259,2.058,1.862,1.674,1.495,1.326,1.164,1.009,0.861,0.72,0.589,0.47,0.366,0.278,0.208,0.155,0.118,0.095,0.083,0.078,0.078,0.079,0.08,0.077,0.072,0.064,0.054,0.044],"ecdf":[0.0,0.8,1.2,1.2,2.9,9.2,12.9,17.9,21.2,22.1,25.4,31.2,36.7,46.7,53.3,58.3,61.7,65.0,66.7,70.4,72.1,74.2,75.8,77.9,79.6,80.8,81.7,83.3,85.0,86.7,89.6,91.2,92.1,93.3,93.8,95.0,95.0,96.2,97.1,97.9,98.3,98.8,99.2,99.2,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,99.6,100.0,100.0,100.0,100.0,100.0],"langs":{"rust":92.6,"java":48.1,"c++":28.6,"typescript":31.7,"python":21.4,"c":10.0,"go":13.3},"cmd_per_step":1.1,"multi_cmd_pct":4.2,"read_pct":67.9,"edit_pct":19.8,"test_pct":10.0,"other_pct":2.4,"first_edit_pct":16.0,"avg_cycles":8.4,"verify_last_pct":64.2,"pass_if_verify":32.5,"pass_if_noverify":34.9,"pass1_pct":33.33,"pass3_pct":38.75,"all3_pct":27.5},{"id":"GPT-6.3 Astra (xhigh)","slug":"gpt-6.3-astra_xhigh","model":"GPT-6.3 Astra","effort":"xhigh","mean_pct":31.67,"sd_pct":0.72,"cost":24.2,"steps_med":119,"steps_mean":146.3,"steps_p90":211,"steps_pass_med":108.0,"steps_fail_med":124.5,"reas_per_step":461,"avg_edits":17.3,"avg_tests":12.2,"loc_per_edit":98.5,"kde":[1.097,1.124,1.203,1.332,1.508,1.725,1.98,2.266,2.581,2.921,3.282,3.661,4.053,4.449,4.839,5.211,5.55,5.843,6.077,6.242,6.337,6.362,6.326,6.239,6.116,5.97,5.813,5.653,5.493,5.334,5.173,5.006,4.828,4.635,4.426,4.201,3.962,3.713,3.458,3.201,2.946,2.695,2.452,2.219,1.998,1.792,1.602,1.43,1.278,1.147,1.038,0.949,0.88,0.828,0.79,0.762,0.739,0.717,0.692,0.66,0.62],"ecdf":[0.0,0.0,0.0,0.4,1.2,1.2,1.2,2.5,4.2,6.7,7.9,9.2,11.2,12.5,13.8,16.2,19.2,22.5,26.2,30.8,35.0,39.2,43.3,47.9,50.8,53.3,54.2,57.1,58.8,62.5,64.6,67.9,70.4,74.2,77.1,77.9,80.4,82.9,84.6,85.0,86.7,87.9,90.0,90.8,92.1,92.1,93.3,93.3,94.6,95.0,95.0,95.4,95.4,95.4,96.7,96.7,97.1,97.1,97.1,97.1,100.0],"langs":{"rust":70.4,"java":37.0,"c++":42.9,"typescript":30.2,"python":23.8,"c":26.7,"go":3.3},"cmd_per_step":1.01,"multi_cmd_pct":0.3,"read_pct":81.2,"edit_pct":10.5,"test_pct":7.9,"other_pct":0.3,"first_edit_pct":12.8,"avg_cycles":9.7,"verify_last_pct":63.8,"pass_if_verify":26.8,"pass_if_noverify":40.2,"pass1_pct":31.67,"pass3_pct":37.5,"all3_pct":25.0},{"id":"GPT-6 Luna (medium)","slug":"gpt-6-luna_medium","model":"GPT-6 Luna","effort":"medium","mean_pct":21.25,"sd_pct":2.17,"cost":0.05,"steps_med":43,"steps_mean":51.6,"steps_p90":90,"steps_pass_med":28,"steps_fail_med":47,"reas_per_step":180,"avg_edits":15.6,"avg_tests":5.8,"loc_per_edit":94.4,"kde":[6.706,7.052,8.017,9.405,10.943,12.343,13.368,13.873,13.83,13.304,12.425,11.337,10.166,8.999,7.886,6.848,5.891,5.014,4.219,3.508,2.884,2.346,1.89,1.51,1.2,0.954,0.763,0.62,0.517,0.447,0.404,0.379,0.359,0.337,0.304,0.262,0.218,0.182,0.161,0.161,0.181,0.214,0.249,0.276,0.286,0.275,0.244,0.2,0.15,0.104,0.065,0.038,0.02,0.009,0.004,0.002,0.001,0.0,0.0,0.0,0.0],"ecdf":[0.0,0.0,2.1,5.8,11.2,18.3,26.7,37.9,45.0,54.2,58.8,65.0,71.2,75.4,78.8,82.9,85.4,87.5,90.8,92.1,92.9,93.8,95.0,96.2,96.2,96.2,96.7,97.5,97.5,97.5,97.5,97.5,97.9,98.3,98.3,98.8,98.8,98.8,98.8,98.8,98.8,98.8,99.2,99.2,99.2,99.6,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0,100.0],"langs":{"rust":55.6,"java":25.9,"c++":28.6,"typescript":14.3,"python":16.7,"c":10.0,"go":13.3},"cmd_per_step":1.12,"multi_cmd_pct":5.9,"read_pct":63.6,"edit_pct":15.9,"test_pct":14.6,"other_pct":5.9,"first_edit_pct":20.8,"avg_cycles":5.3,"verify_last_pct":69.6,"pass_if_verify":17.4,"pass_if_noverify":30.1,"pass1_pct":21.25,"pass3_pct":26.25,"all3_pct":16.25}],"gpt_paired":[{"t":"0xMiden__miden-vm-c_5a9834d","mp":0,"xp":0,"ml":715,"xl":1033,"ms":82.3,"xs":777.7,"mr":6.3,"xr":112.1,"w":"tie"},{"t":"0xPlaygrounds__rig-2301","mp":3,"xp":3,"ml":65,"xl":83,"ms":16.3,"xs":45.7,"mr":0.1,"xr":14.9,"w":"tie"},{"t":"777genius__agent-teams-ai-246","mp":0,"xp":0,"ml":557,"xl":901,"ms":87.3,"xs":229.3,"mr":3.5,"xr":79.0,"w":"tie"},{"t":"777genius__agent-teams-ai-c_1ccc143","mp":0,"xp":2,"ml":395,"xl":785,"ms":40,"xs":127.3,"mr":1.9,"xr":100.4,"w":"xh"},{"t":"777genius__agent-teams-ai-c_1f4c550","mp":0,"xp":0,"ml":11,"xl":12,"ms":8.7,"xs":15.7,"mr":0.0,"xr":2.1,"w":"tie"},{"t":"Alishahryar1__free-claude-code-845","mp":0,"xp":0,"ml":3603,"xl":3474,"ms":38.7,"xs":102,"mr":2.0,"xr":59.0,"w":"tie"},{"t":"Alishahryar1__free-claude-code-883","mp":0,"xp":0,"ml":2388,"xl":4313,"ms":55,"xs":112.7,"mr":1.8,"xr":64.7,"w":"tie"},{"t":"Alishahryar1__free-claude-code-929","mp":3,"xp":3,"ml":1349,"xl":1749,"ms":43.7,"xs":143,"mr":2.0,"xr":115.0,"w":"tie"},{"t":"CherryHQ__cherry-studio-13430","mp":0,"xp":0,"ml":5278,"xl":5194,"ms":77.7,"xs":167.7,"mr":2.5,"xr":48.5,"w":"tie"},{"t":"CherryHQ__cherry-studio-13587","mp":0,"xp":0,"ml":788,"xl":1043,"ms":42,"xs":186,"mr":3.4,"xr":87.6,"w":"tie"},{"t":"DeepLabCut__DeepLabCut-3303","mp":0,"xp":0,"ml":760,"xl":1099,"ms":30,"xs":89.3,"mr":0.9,"xr":76.3,"w":"tie"},{"t":"ETLCPP__etl-1334","mp":0,"xp":0,"ml":288,"xl":330,"ms":38.7,"xs":85,"mr":2.2,"xr":71.4,"w":"tie"},{"t":"EvoScientist__EvoScientist-152","mp":0,"xp":0,"ml":1137,"xl":1646,"ms":68.3,"xs":152,"mr":3.6,"xr":65.9,"w":"tie"},{"t":"EvoScientist__EvoScientist-171","mp":0,"xp":0,"ml":824,"xl":1268,"ms":63,"xs":139.7,"mr":6.3,"xr":89.3,"w":"tie"},{"t":"EvoScientist__EvoScientist-307","mp":0,"xp":0,"ml":2365,"xl":3950,"ms":76.3,"xs":149.3,"mr":5.0,"xr":45.8,"w":"tie"},{"t":"EvoScientist__EvoScientist-376","mp":0,"xp":0,"ml":1869,"xl":2733,"ms":115.7,"xs":190.7,"mr":9.7,"xr":66.0,"w":"tie"},{"t":"GizClaw__flowcraft-84","mp":0,"xp":0,"ml":7565,"xl":9036,"ms":79.3,"xs":187.7,"mr":3.0,"xr":58.4,"w":"tie"},{"t":"Hans-Halverson__brimstone-412","mp":3,"xp":2,"ml":342,"xl":333,"ms":38,"xs":77.3,"mr":0.5,"xr":29.4,"w":"med"},{"t":"Hans-Halverson__brimstone-454","mp":3,"xp":3,"ml":982,"xl":1327,"ms":100,"xs":182,"mr":2.8,"xr":70.6,"w":"tie"},{"t":"Mrmayman__quantumlauncher-c_fb3452c","mp":3,"xp":3,"ml":891,"xl":1394,"ms":68.3,"xs":141.7,"mr":2.5,"xr":58.5,"w":"tie"},{"t":"Open-Legal-Products__mike-299","mp":0,"xp":0,"ml":83,"xl":295,"ms":18.3,"xs":65.3,"mr":0.2,"xr":67.7,"w":"tie"},{"t":"PrimeIntellect-ai__verifiers-c_75990f2","mp":3,"xp":3,"ml":887,"xl":1013,"ms":36,"xs":100.7,"mr":1.3,"xr":50.8,"w":"tie"},{"t":"RakuenSoftware__aimee-2499","mp":0,"xp":0,"ml":728,"xl":893,"ms":65.3,"xs":186.3,"mr":4.2,"xr":144.2,"w":"tie"},{"t":"RakuenSoftware__aimee-2570","mp":0,"xp":0,"ml":312,"xl":462,"ms":25,"xs":139.7,"mr":0.6,"xr":96.8,"w":"tie"},{"t":"RakuenSoftware__aimee-2581","mp":2,"xp":3,"ml":553,"xl":689,"ms":48.3,"xs":119.7,"mr":2.7,"xr":91.6,"w":"xh"},{"t":"RakuenSoftware__aimee-c_1c60c9c","mp":0,"xp":0,"ml":723,"xl":925,"ms":29.7,"xs":111.7,"mr":0.5,"xr":55.5,"w":"tie"},{"t":"RakuenSoftware__aimee-c_b59e070","mp":0,"xp":0,"ml":2268,"xl":2685,"ms":58.3,"xs":115,"mr":2.2,"xr":81.0,"w":"tie"},{"t":"RakuenSoftware__aimee-c_d9e4faf","mp":0,"xp":0,"ml":2265,"xl":2968,"ms":113.7,"xs":222,"mr":4.2,"xr":44.0,"w":"tie"},{"t":"TheYahya__enola-50","mp":2,"xp":0,"ml":957,"xl":1289,"ms":19,"xs":47,"mr":0.5,"xr":58.6,"w":"med"},{"t":"actor-framework__actor-framework-2360","mp":0,"xp":0,"ml":323,"xl":492,"ms":57.3,"xs":98,"mr":2.2,"xr":54.0,"w":"tie"},{"t":"aldinokemal__go-whatsapp-web-multidevice-710","mp":0,"xp":0,"ml":1753,"xl":2283,"ms":83,"xs":167.7,"mr":7.6,"xr":68.4,"w":"tie"},{"t":"apache__devlake-8877","mp":1,"xp":1,"ml":2215,"xl":2458,"ms":71.7,"xs":185.7,"mr":5.5,"xr":85.5,"w":"tie"},{"t":"apache__kafka-22505","mp":0,"xp":0,"ml":217,"xl":273,"ms":49.3,"xs":108.3,"mr":0.6,"xr":40.7,"w":"tie"},{"t":"apache__pinot-18208","mp":3,"xp":3,"ml":1937,"xl":2013,"ms":43.3,"xs":107.3,"mr":0.7,"xr":30.7,"w":"tie"},{"t":"babarot__afx-69","mp":0,"xp":0,"ml":376,"xl":482,"ms":36.7,"xs":88.7,"mr":2.8,"xr":146.7,"w":"tie"},{"t":"basicmachines-co__basic-memory-1102","mp":0,"xp":0,"ml":3568,"xl":3603,"ms":45.7,"xs":188.3,"mr":1.9,"xr":96.8,"w":"tie"},{"t":"cli__cli-c_0c2eea6","mp":0,"xp":0,"ml":2130,"xl":2357,"ms":81,"xs":122.3,"mr":4.7,"xr":43.2,"w":"tie"},{"t":"cmu-phil__tetrad-c_5a3d308","mp":3,"xp":1,"ml":362,"xl":359,"ms":19.7,"xs":34,"mr":0.1,"xr":7.9,"w":"med"},{"t":"cmu-phil__tetrad-c_d0e10cd","mp":0,"xp":0,"ml":2061,"xl":2683,"ms":84.3,"xs":157.7,"mr":4.7,"xr":43.3,"w":"tie"},{"t":"crabtalk__crabtalk-116","mp":3,"xp":3,"ml":2650,"xl":3080,"ms":108.7,"xs":140.3,"mr":3.5,"xr":38.8,"w":"tie"},{"t":"dexidp__dex-4929","mp":0,"xp":0,"ml":1354,"xl":1587,"ms":70.7,"xs":183.7,"mr":8.0,"xr":139.5,"w":"tie"},{"t":"dream-num__univer-6921","mp":0,"xp":0,"ml":546,"xl":1305,"ms":68.7,"xs":209,"mr":3.7,"xr":77.6,"w":"tie"},{"t":"dromara__dax-pay-c_d5b9619","mp":3,"xp":3,"ml":1368,"xl":1407,"ms":14.3,"xs":36.3,"mr":0.1,"xr":17.1,"w":"tie"},{"t":"dromara__dax-pay-c_f88f383","mp":0,"xp":0,"ml":830,"xl":1320,"ms":44,"xs":94.7,"mr":0.7,"xr":44.8,"w":"tie"},{"t":"duckdb__duckdb-21978","mp":3,"xp":3,"ml":906,"xl":1060,"ms":79,"xs":85.3,"mr":0.9,"xr":12.1,"w":"tie"},{"t":"duckdb__duckdb-c_0e9c0eb","mp":3,"xp":3,"ml":813,"xl":880,"ms":43.3,"xs":189,"mr":1.8,"xr":42.4,"w":"tie"},{"t":"encounter__aurora-78","mp":0,"xp":0,"ml":849,"xl":1164,"ms":96.7,"xs":213.3,"mr":7.4,"xr":81.3,"w":"tie"},{"t":"get-bb__bb-c_c88c518","mp":3,"xp":3,"ml":1091,"xl":1098,"ms":19.3,"xs":66,"mr":0.2,"xr":20.3,"w":"tie"},{"t":"get-bb__bb-c_cd3c6ef","mp":3,"xp":2,"ml":991,"xl":1144,"ms":37.7,"xs":84.3,"mr":0.4,"xr":27.6,"w":"med"},{"t":"github__spec-kit-2389","mp":0,"xp":0,"ml":815,"xl":1542,"ms":49.3,"xs":106.3,"mr":3.4,"xr":71.4,"w":"tie"},{"t":"google-gemini__gemini-cli-21776","mp":0,"xp":0,"ml":1593,"xl":1659,"ms":43,"xs":67,"mr":2.1,"xr":43.7,"w":"tie"},{"t":"iced-rs__iced-3278","mp":3,"xp":2,"ml":562,"xl":586,"ms":54,"xs":93,"mr":2.0,"xr":59.3,"w":"med"},{"t":"janosmiko__lfk-578","mp":0,"xp":0,"ml":2233,"xl":3677,"ms":154.3,"xs":260.3,"mr":6.7,"xr":43.0,"w":"tie"},{"t":"jhao104__proxy_pool-c_9dc9bed","mp":3,"xp":2,"ml":1226,"xl":1388,"ms":16,"xs":46.7,"mr":0.4,"xr":57.4,"w":"med"},{"t":"katspaugh__wavesurfer.js-4340","mp":0,"xp":0,"ml":1191,"xl":1615,"ms":89,"xs":129,"mr":7.7,"xr":75.8,"w":"tie"},{"t":"kubb-labs__kubb-3715","mp":0,"xp":0,"ml":649,"xl":1369,"ms":37,"xs":126.3,"mr":2.5,"xr":103.8,"w":"tie"},{"t":"kubb-labs__kubb-3795","mp":3,"xp":3,"ml":2568,"xl":2782,"ms":27,"xs":83.3,"mr":0.9,"xr":69.8,"w":"tie"},{"t":"langchain-ai__openwiki-c_60f7877","mp":0,"xp":0,"ml":1085,"xl":1574,"ms":47,"xs":105.3,"mr":2.8,"xr":52.3,"w":"tie"},{"t":"lerna__lerna-4300","mp":3,"xp":3,"ml":1572,"xl":1557,"ms":19.7,"xs":45,"mr":0.2,"xr":18.4,"w":"tie"},{"t":"letta-ai__letta-code-2798","mp":0,"xp":0,"ml":4603,"xl":4644,"ms":18.3,"xs":86.3,"mr":0.2,"xr":20.6,"w":"tie"},{"t":"letta-ai__letta-code-3687","mp":0,"xp":0,"ml":1088,"xl":1690,"ms":85.7,"xs":234.3,"mr":8.0,"xr":121.9,"w":"tie"},{"t":"litexlang__golitex-c_b6b21dc","mp":3,"xp":3,"ml":454,"xl":815,"ms":78.7,"xs":233.3,"mr":1.6,"xr":44.5,"w":"tie"},{"t":"lucianodato__libspecbleach-128","mp":0,"xp":0,"ml":579,"xl":852,"ms":26.7,"xs":99.7,"mr":1.0,"xr":95.2,"w":"tie"},{"t":"lucianodato__libspecbleach-81","mp":0,"xp":3,"ml":994,"xl":1239,"ms":15,"xs":83,"mr":0.7,"xr":92.5,"w":"xh"},{"t":"lucianodato__libspecbleach-83","mp":2,"xp":1,"ml":440,"xl":877,"ms":23.3,"xs":95.3,"mr":0.7,"xr":71.0,"w":"med"},{"t":"lucianodato__libspecbleach-86","mp":3,"xp":1,"ml":3711,"xl":3879,"ms":38,"xs":89,"mr":3.1,"xr":69.9,"w":"med"},{"t":"lucianodato__libspecbleach-90","mp":0,"xp":0,"ml":1131,"xl":1504,"ms":27,"xs":68.3,"mr":1.8,"xr":77.0,"w":"tie"},{"t":"lumina-layer-studio__Lumina-Layers-c_2442e44","mp":2,"xp":2,"ml":191,"xl":378,"ms":35,"xs":145.3,"mr":0.9,"xr":128.6,"w":"tie"},{"t":"lumina-layer-studio__Lumina-Layers-c_9bccaf3","mp":3,"xp":3,"ml":1087,"xl":1737,"ms":41.7,"xs":160.3,"mr":1.4,"xr":68.5,"w":"tie"},{"t":"microsoft__agent-framework-go-110","mp":0,"xp":0,"ml":3095,"xl":919,"ms":44.7,"xs":78.7,"mr":1.8,"xr":58.5,"w":"tie"},{"t":"monkeytypegame__monkeytype-8134","mp":0,"xp":0,"ml":2230,"xl":2648,"ms":60.3,"xs":169,"mr":3.9,"xr":79.8,"w":"tie"},{"t":"netease-youdao__LobsterAI-1091","mp":0,"xp":0,"ml":1811,"xl":2064,"ms":66.7,"xs":157.7,"mr":5.1,"xr":95.7,"w":"tie"},{"t":"netease-youdao__LobsterAI-2080","mp":3,"xp":3,"ml":661,"xl":1064,"ms":48.7,"xs":120.3,"mr":1.9,"xr":69.9,"w":"tie"},{"t":"noctalia-dev__noctalia-c_13931d8","mp":3,"xp":3,"ml":346,"xl":430,"ms":720.7,"xs":567.3,"mr":7.2,"xr":109.9,"w":"tie"},{"t":"openmemind__memind-2","mp":0,"xp":0,"ml":614,"xl":896,"ms":61,"xs":139,"mr":3.1,"xr":71.2,"w":"tie"},{"t":"openmemind__memind-43","mp":0,"xp":0,"ml":1041,"xl":1983,"ms":47.7,"xs":82.7,"mr":1.9,"xr":36.2,"w":"tie"},{"t":"openmemind__memind-c_3f347c2","mp":3,"xp":3,"ml":754,"xl":1169,"ms":60.7,"xs":154.3,"mr":3.3,"xr":125.3,"w":"tie"},{"t":"qicosmos__iguana-383","mp":0,"xp":0,"ml":2666,"xl":3581,"ms":97.7,"xs":171,"mr":14.1,"xr":69.6,"w":"tie"},{"t":"teng-lin__notebooklm-py-1557","mp":0,"xp":0,"ml":1078,"xl":1420,"ms":54,"xs":109.3,"mr":2.5,"xr":49.8,"w":"tie"},{"t":"xremap__xremap-892","mp":0,"xp":0,"ml":431,"xl":659,"ms":52,"xs":625,"mr":2.2,"xr":114.5,"w":"tie"}]};

const BLOG_COLORS = {
  "claude-opus-5.6_xhigh":    "#cc501d",
  "claude-opus-5.6_medium":   "#ea7a47",
  "claude-opus-5.5_xhigh":    "#c97a40",
  "claude-opus-5.5_medium":   "#dfb08a",
  "gemini-4-neon_high":       "#195bce",
  "deepseek-v4.1-flash_high": "#7741ce",
  "gpt-6.3-astra_medium":     "#15836c",
  "gpt-6.3-astra_xhigh":      "#0d5c4b",
  "gpt-6-luna_medium":        "#2eb88a",
};

const BLOG_SHORT = {
  "claude-opus-5.6_xhigh":    "Opus 5.6 (xhigh)",
  "claude-opus-5.6_medium":   "Opus 5.6 (med)",
  "claude-opus-5.5_xhigh":    "Opus 5.5 (xhigh)",
  "claude-opus-5.5_medium":   "Opus 5.5 (med)",
  "gemini-4-neon_high":       "Gemini 4 Neon",
  "deepseek-v4.1-flash_high": "DeepSeek-V4.1-Flash",
  "gpt-6.3-astra_medium":     "GPT-6.3 (med)",
  "gpt-6.3-astra_xhigh":      "GPT-6.3 (xhigh)",
  "gpt-6-luna_medium":        "GPT-6 Luna",
};

const DEFAULT_SLUGS = [
  "gemini-4-neon_high",
  "deepseek-v4.1-flash_high",
  "claude-opus-5.6_medium",
  "gpt-6.3-astra_medium",
  "claude-opus-5.5_medium",
  "gpt-6-luna_medium",
];

let blogStepMode = "density";
let blogActiveStep = null;
let blogPinnedStep = null;
let blogActiveWork = null;
let blogActiveWorkCat = null;
let blogActiveDna = null;
let blogPinnedDna = null;
let blogGptMetric = "lines";
let blogActiveGptTask = null;
let blogHeatRow = null;
let blogHeatCol = null;

function blogColor(slug) {
  return BLOG_COLORS[slug] || "#2957d4";
}

function blogEffortTag(m) {
  return m.effort === "xhigh" ? "xhigh" : m.effort[0].toUpperCase() + m.effort.slice(1);
}

function blogTaskRunUrl(slug, taskId, round) {
  if (typeof tasks !== "undefined" && tasks.v2) {
    const idx = tasks.v2.findIndex(t => t.id === taskId);
    if (idx >= 0) return `#v2/runs/${slug}/${idx}/${round}`;
  }
  return `#v2/runs/${slug}`;
}

function buildDefaultTableHtml() {
  const bySlug = Object.fromEntries(BLOG_DATA.models.map(m => [m.slug, m]));
  const rows = DEFAULT_SLUGS.map((slug, idx) => {
    const m = bySlug[slug];
    const col = blogColor(slug);
    const barW = Math.round((m.mean_pct / 42) * 100);
    const isBestCost = slug === "deepseek-v4.1-flash_high";
    const isFastest = slug === "claude-opus-5.6_medium";
    const badge = slug === "deepseek-v4.1-flash_high"
      ? `<span class="defTag isValue">Open-weight · 8.5x cheaper</span>`
      : slug === "claude-opus-5.6_medium"
        ? `<span class="defTag isFast">Fastest</span>`
        : "";
    return `<tr>
      <td class="defRank">${idx + 1}</td>
      <td class="defModel"><span class="roSwatch" style="background:${col}"></span><b>${m.model}</b>${badge}</td>
      <td><span class="effort">${blogEffortTag(m)}</span></td>
      <td class="defScore">
        <div class="defScoreWrap">
          <div class="defBarTrack"><div class="defBarFill" style="width:${barW}%;background:${col}"></div></div>
          <b>${m.mean_pct.toFixed(2)}%</b><span class="defSd">± ${m.sd_pct.toFixed(2)}%</span>
        </div>
      </td>
      <td class="defNum${isBestCost ? " isHi" : ""}">$${m.cost.toFixed(2)}</td>
      <td class="defNum${isFastest ? " isHi" : ""}">${m.steps_mean.toFixed(1)}</td>
    </tr>`;
  }).join("");

  return `<div class="defTableWrap"><table class="defTable">
    <thead><tr>
      <th>#</th>
      <th>Model</th>
      <th>Default effort</th>
      <th>Pass rate (3 runs)</th>
      <th class="numHead">Cost / task</th>
      <th class="numHead">Avg steps</th>
    </tr></thead>
    <tbody>${rows}</tbody>
  </table></div>`;
}

function renderBlog() {
  document.title = "Blog · SWE-Bench-ProMax";
  const libMedUrl = blogTaskRunUrl("gpt-6.3-astra_medium", "lucianodato__libspecbleach-83", 1);
  const libXhUrl  = blogTaskRunUrl("gpt-6.3-astra_xhigh",  "lucianodato__libspecbleach-83", 1);
  const enoMedUrl = blogTaskRunUrl("gpt-6.3-astra_medium", "TheYahya__enola-50", 2);
  const enoXhUrl  = blogTaskRunUrl("gpt-6.3-astra_xhigh",  "TheYahya__enola-50", 2);

  main.innerHTML = `<h1 class="heading">Blog</h1>
  <article class="blogWrap">
    <section class="card blogHero">
      <div class="blogKicker">V2.0.1 ANALYSIS · DECEMBER 2026</div>
      <h1>How Top Coding Agents Handle Large Refactors: Lessons from 2,160 Runs</h1>
      <p class="blogLead">Multi-file refactoring tests coding agents much harder than single-file bug fixes. Most top models finish with similar pass rates (33% to 38%), but they behave very differently behind the scenes. Costs vary by more than 10x, step counts vary by more than 7x, and each model has its own editing style and language strengths.</p>
      <div class="blogStats">
        <div><b>2,160</b><span>Total runs</span></div>
        <div><b>185K</b><span>Agent steps</span></div>
        <div><b>32.2B</b><span>Tokens used</span></div>
        <div><b>7</b><span>Languages · 80 tasks</span></div>
      </div>
    </section>

    <section class="card blogSection">
      <div class="blogSecHead">
        <div>
          <h2>1. Out of the box: default reasoning effort</h2>
          <p>Most developers run models with their default API settings instead of paying for maximum reasoning. Here is how all six model families compare at their official default effort.</p>
        </div>
      </div>
      ${buildDefaultTableHtml()}
      <div class="blogProseCols">
        <div>
          <h4>A three-way tie at the top</h4>
          <p>With default settings, the top three models (<b>Gemini 4 Neon</b>, <b>DeepSeek-V4.1-Flash</b>, and <b>Claude Opus 5.6</b>) all land within 0.8 points of each other, well inside their run-to-run standard deviation (1.25% to 1.44%).</p>
        </div>
        <div>
          <h4>Big gaps in cost and speed</h4>
          <p>Open-weight <b>DeepSeek-V4.1-Flash</b> effectively matches the top closed models right out of the box at just <b>$0.41 per task</b> (8.5x cheaper than Gemini 4 Neon and 5.3x cheaper than Claude Opus 5.6). Meanwhile, <b>Claude Opus 5.6</b> is by far the fastest at <b>19.4 steps</b> per task.</p>
        </div>
      </div>
    </section>

    <section class="card blogSection">
      <div class="blogSecHead">
        <div>
          <h2>2. How many steps each agent takes</h2>
          <p>Hover or click a model below to highlight its step counts across all 240 runs (80 tasks x 3 rounds). Other models fade to gray so you can compare typical run lengths and long runs side by side.</p>
        </div>
        <div class="segToggle" role="tablist" aria-label="Chart view">
          <button class="active" data-mode="density" onclick="setBlogStepMode('density', this)">Distribution</button>
          <button data-mode="ecdf" onclick="setBlogStepMode('ecdf', this)">Finished by step (%)</button>
        </div>
      </div>
      <div class="blogChips" id="stepChips"></div>
      <div class="blogReadout" id="stepReadout">Hover a curve or model button to see its median steps, 90th percentile (P90), and passing vs. failing step counts. Click to pin.</div>
      <div class="blogChartBox" id="stepChart"></div>
      <div class="blogTakeaways">
        <div class="personaCard" style="--pcol:#cc501d">
          <h4>Fast, big edits · Claude Opus 5.6</h4>
          <p>Median <b>17 steps</b> (medium) to <b>33 steps</b> (xhigh). Compared to Opus 5.5 (xhigh) at 142 median steps, Opus 5.6 (xhigh) scores slightly higher (<b>37.92%</b> vs. 37.08%) with <b>75% fewer steps</b> and <b>59% lower cost</b> ($4.59 vs. $11.11 per task).</p>
        </div>
        <div class="personaCard" style="--pcol:#7741ce">
          <h4>Small edits, lots of testing · DeepSeek-V4.1-Flash</h4>
          <p>Median <b>121 steps</b> (P90: 226), with <b>38.1 edits</b> and <b>17.6 test runs</b> per task. Taking small, steady steps gets it to <b>35.83%</b> at just <b>$0.41 per task</b>.</p>
        </div>
        <div class="personaCard" style="--pcol:#195bce">
          <h4>Reads first, edits in big chunks · Gemini 4 Neon</h4>
          <p>Median <b>78 steps</b> (P90: 122). It spends most of its early run reading and mapping the repo, then makes large edits across multiple files (about 216 changed lines per edit).</p>
        </div>
      </div>
    </section>

    <section class="card blogSection">
      <div class="blogSecHead">
        <div>
          <h2>3. How agents spend their time: reading, editing, and testing</h2>
          <p>Every shell command falls into reading and searching, editing code, running tests and builds, or helper commands. Hover any model row or category to compare work habits, edit-test loops, and parallel commands.</p>
        </div>
      </div>
      <div class="workLegend" id="workLegend">
        <button class="workLegBtn" data-cat="read"><i style="background:#5b8def"></i>Read &amp; search</button>
        <button class="workLegBtn" data-cat="edit"><i style="background:#e07a5f"></i>Edit code</button>
        <button class="workLegBtn" data-cat="test"><i style="background:#1b9e77"></i>Test &amp; build</button>
        <button class="workLegBtn" data-cat="other"><i style="background:#cbd5e1"></i>Other</button>
      </div>
      <div class="blogReadout" id="workReadout">Hover a model row or legend item to see its reading/editing/testing mix, when it makes its first edit, how many edit-test loops it runs, and commands per step.</div>
      <div class="workWrap" id="workChart"></div>
      <div class="blogProseCols blogProseThree">
        <div>
          <h4>Reading vs. testing balance</h4>
          <p><b>GPT-6.3 Astra</b> spends over three-quarters of its commands just reading (81% at xhigh) and only about 8% running tests.</p>
          <p>By comparison, <b>DeepSeek-V4.1-Flash</b> and <b>Gemini 4 Neon</b> devote roughly 14% of their commands to tests and builds, nearly twice GPT-6.3's share.</p>
        </div>
        <div>
          <h4>When editing starts and how tight loops are</h4>
          <p><b>Gemini 4 Neon</b> waits until nearly two-thirds of the run is over (median 64%) before making its very first code edit, then finishes with just a few big edit-test rounds.</p>
          <p><b>DeepSeek-V4.1-Flash</b> and <b>Claude Opus 5.5 (xhigh)</b> do the opposite: they start editing earlier and average about 15 small edit-test loops per task.</p>
        </div>
        <div>
          <h4>Why Claude Opus 5.6 finishes in so few steps</h4>
          <p>Almost every model issues one shell command per step (1.0 to 1.1 on average). <b>Claude Opus 5.6</b> is the big exception: it runs <b>2.5 to 3.2 commands in parallel</b> on most turns.</p>
          <p>That batching explains why Opus 5.6 finishes in 17 to 33 steps while still doing thorough repo reads and checks.</p>
        </div>
      </div>
    </section>

    <section class="card blogSection">
      <div class="blogSecHead">
        <div>
          <h2>4. Edit size vs. how often agents run tests</h2>
          <p>Comparing average edits per task against changed lines per edit shows two very different coding styles. Bigger circles mean more test runs per task.</p>
        </div>
      </div>
      <div class="blogChips" id="dnaChips"></div>
      <div class="blogReadout" id="dnaReadout">Hover any circle or model button to compare edit count, lines per edit, test runs, and reasoning tokens per step. Click to pin.</div>
      <div class="blogChartBox" id="dnaChart"></div>
    </section>

    <section class="card blogSection">
      <div class="blogSecHead">
        <div>
          <h2>5. Surprise: why GPT-6.3 Astra (xhigh) scores lower than medium</h2>
          <p>Each dot below is one of the 80 tasks, comparing GPT-6.3 Astra at medium (horizontal) vs. xhigh (vertical). Dots above the diagonal mean xhigh did more work on that exact task. Hover any dot to inspect the gap.</p>
        </div>
        <div class="segToggle" role="tablist" aria-label="Comparison metric">
          <button class="active" data-metric="lines" onclick="setBlogGptMetric('lines', this)">Patch size</button>
          <button data-metric="steps" onclick="setBlogGptMetric('steps', this)">Steps</button>
          <button data-metric="reas" onclick="setBlogGptMetric('reas', this)">Thinking tokens</button>
        </div>
      </div>
      <div class="gptLegend">
        <span><i style="background:#dc2626"></i>Medium won (8 tasks)</span>
        <span><i style="background:#0f766e"></i>xhigh won (3 tasks)</span>
        <span><i style="background:#cbd5e1"></i>Same score (69 tasks)</span>
        <span class="gptStatRight">33.75% ($3.78) &rarr; <b>31.67% ($24.20)</b></span>
      </div>
      <div class="blogReadout" id="gptReadout">Hover any dot to compare medium vs. xhigh on that task. Switch tabs above to compare patch size, steps, and thinking tokens.</div>
      <div class="blogChartBox" id="gptChart"></div>
      <div class="blogProseCols">
        <div>
          <h4>More thinking led to bigger, noisier edits</h4>
          <p>This drop is not caused by timeouts: <b>GPT-6.3 Astra (xhigh)</b> finishes and submits normally on 235 of 240 runs. Instead, it spends <b>23.5x more thinking tokens</b> (on 80 of 80 tasks), takes <b>2.4x more steps</b> (79 of 80), and writes larger diffs on <b>74 of 80 tasks</b> (median +35% lines).</p>
          <p>All that extra thinking often pulls the model into rewriting surrounding code that did not need to change, breaking tests that medium already passed cleanly.</p>
        </div>
        <div>
          <h4>Two real examples from the chart</h4>
          <div class="caseList">
            <div class="caseItem">
              <div class="caseHead"><b>lucianodato__libspecbleach-83</b><span>C · Round 1</span></div>
              <p><b>Medium (Pass):</b> 22 steps · 15 files · 398 lines.<br><b>xhigh (Fail):</b> 91 steps · 20 files · 860 lines (2.2x bigger), editing 5 extra files outside the core change.</p>
              <div class="caseLinks"><a href="${libMedUrl}">Inspect medium run (Pass)</a><a href="${libXhUrl}">Inspect xhigh run (Fail)</a></div>
            </div>
            <div class="caseItem">
              <div class="caseHead"><b>TheYahya__enola-50</b><span>Go · Round 2</span></div>
              <p><b>Medium (Pass):</b> 19 steps · 16 files · 904 lines.<br><b>xhigh (Fail):</b> 56 steps · 21 files · 1,285 lines (+42%), adding 6 extra files and failing all 3 rounds.</p>
              <div class="caseLinks"><a href="${enoMedUrl}">Inspect medium run (Pass)</a><a href="${enoXhUrl}">Inspect xhigh run (Fail)</a></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="card blogSection">
      <div class="blogSecHead">
        <div>
          <h2>6. Results by programming language</h2>
          <p>Hover any row or column to highlight one model across all languages, or compare all models on a single language. Column headers show the task count and median files changed.</p>
        </div>
      </div>
      <div class="blogReadout" id="langReadout">Hover any cell, model, or language column to compare average pass rates (3 runs each) across all 7 languages.</div>
      <div class="blogHeatWrap" id="langHeatmap"></div>
      <div class="blogProseCols">
        <div>
          <h4>Why Rust scores highest and Go scores lowest</h4>
          <p>Rust does not score high because the tasks are small. Rust refactors still touch dozens of files on average, more than Python or C, though the total changed lines are smaller. What helps agents most is Rust's strict compiler and borrow checker, which point directly to every broken line after an edit.</p>
          <p>Go tasks are the opposite. They spread across the highest median number of files in the benchmark, and Go's implicit interfaces mean a multi-package refactor can compile cleanly while quietly breaking behavior at runtime.</p>
          <p>The other languages fall in between for similar reasons. TypeScript tasks have the largest code diffs overall, while Python has no whole-repo compiler to catch cross-file mistakes before tests run.</p>
        </div>
        <div>
          <h4>Different models win in different languages</h4>
          <p>No single model wins everywhere. <b>Gemini 4 Neon</b> stands out on Rust and C++, while the <b>Claude Opus</b> models lead on Java, TypeScript, and Go, and tie with <b>GPT-6.3 Astra (medium)</b> at the top of Python.</p>
          <p><b>DeepSeek-V4.1-Flash</b> takes first place in C. Its steady pattern of making many small edits and running frequent compile-and-test loops pays off especially well there.</p>
        </div>
      </div>
    </section>

    <section class="card blogFooterNote">
      <h3>Explore the full data</h3>
      <p>All 2,160 full run logs, model patches, and task results are free to download on ${link(trajectoryDataset, "Hugging Face")} and browse in our <a href="#v2/runs">Runs explorer</a>. Want to submit a new model or custom coding agent? Check the <a href="#v2/about">About</a> page.</p>
    </section>
  </article>`;

  buildStepSection();
  buildWorkSection();
  buildDnaSection();
  drawGptChart();
  buildLangHeatmap();
}

function setBlogStepMode(mode, btn) {
  blogStepMode = mode;
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === btn));
  drawStepChart();
}

function setBlogGptMetric(metric, btn) {
  blogGptMetric = metric;
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === btn));
  drawGptChart();
}

function drawGptChart() {
  const el = $("#gptChart");
  if (!el) return;
  const pts = BLOG_DATA.gpt_paired || [];
  const w = Math.max(540, el.clientWidth || 860);
  const h = w < 640 ? 330 : 390;
  const L = 64, R = w - 34, T = 28, B = h - 48;

  const cfg = {
    lines: {
      xk: "ml", yk: "xl", maxV: 4200, ticks: [0, 1000, 2000, 3000, 4000],
      fmt: v => v === 0 ? "0" : (v >= 1000 ? (v / 1000) + "K" : String(v)),
      xLbl: "GPT-6.3 Astra (medium) avg. changed lines per task",
      yLbl: "GPT-6.3 Astra (xhigh) avg. changed lines",
      aboveTxt: "74 / 80 tasks: xhigh writes larger patches",
      belowTxt: "Smaller patch than medium",
      showDiag: true,
    },
    steps: {
      xk: "ms", yk: "xs", maxV: 270, ticks: [0, 50, 100, 150, 200, 250],
      fmt: v => String(v),
      xLbl: "GPT-6.3 Astra (medium) avg. steps per task",
      yLbl: "GPT-6.3 Astra (xhigh) avg. steps",
      aboveTxt: "79 / 80 tasks: xhigh takes more steps",
      belowTxt: "Fewer steps",
      showDiag: true,
    },
    reas: {
      xk: "mr", yk: "xr", maxV: 220, maxX: 16, ticksX: [0, 4, 8, 12, 16], ticksY: [0, 50, 100, 150, 200],
      fmt: v => v + "K",
      xLbl: "GPT-6.3 Astra (medium) avg. thinking tokens / task",
      yLbl: "GPT-6.3 Astra (xhigh) avg. thinking tokens",
      aboveTxt: "80 / 80 tasks: xhigh uses 23.5x more thinking tokens on average",
      belowTxt: "",
      showDiag: false,
    },
  }[blogGptMetric];

  const maxX = cfg.maxX || cfg.maxV;
  const maxY = cfg.maxV;
  const X = v => L + (R - L) * (Math.min(maxX, v) / maxX);
  const Y = v => B - (B - T) * (Math.min(maxY, v) / maxY);

  let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" class="blogSvg">`;

  if (cfg.showDiag) {
    // Upper triangle tint ("xhigh does more")
    svg += `<polygon points="${L},${T} ${R},${T} ${L},${B}" fill="#fff7f7"/>`;
    svg += `<polygon points="${R},${T} ${R},${B} ${L},${B}" fill="#f8fafc"/>`;
  } else {
    svg += `<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" fill="#fff9f9"/>`;
  }

  const yTicks = cfg.ticksY || cfg.ticks;
  const xTicks = cfg.ticksX || cfg.ticks;
  yTicks.forEach(yv => {
    const py = Y(yv).toFixed(1);
    svg += `<line x1="${L}" y1="${py}" x2="${R}" y2="${py}" stroke="#eef1f6"/>`;
    svg += `<text x="${L - 10}" y="${Number(py) + 4}" text-anchor="end" fill="#64748b" font-size="11">${cfg.fmt(yv)}</text>`;
  });
  xTicks.forEach(xv => {
    const px = X(xv).toFixed(1);
    svg += `<line x1="${px}" y1="${T}" x2="${px}" y2="${B}" stroke="#f3f5f9"/>`;
    svg += `<text x="${px}" y="${B + 18}" text-anchor="middle" fill="#64748b" font-size="11">${cfg.fmt(xv)}</text>`;
  });

  if (cfg.showDiag) {
    svg += `<line x1="${L}" y1="${B}" x2="${R}" y2="${T}" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5 4"/>`;
    svg += `<text x="${R - 8}" y="${T + 36}" text-anchor="end" fill="#94a3b8" font-size="11" font-style="italic">Equal (y = x)</text>`;
  }
  svg += `<text x="${L + 12}" y="${T + 20}" fill="#b91c1c" font-size="12" font-weight="650">${cfg.aboveTxt}</text>`;
  if (cfg.belowTxt) {
    svg += `<text x="${R - 12}" y="${B - 10}" text-anchor="end" fill="#94a3b8" font-size="11.5" font-style="italic">${cfg.belowTxt}</text>`;
  }

  svg += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="#d8dee9" stroke-width="1.2"/>`;
  svg += `<text x="${(L + R) / 2}" y="${h - 8}" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">${cfg.xLbl}</text>`;
  svg += `<text x="14" y="${T - 10}" text-anchor="start" fill="#475569" font-size="11.5" font-weight="600">${cfg.yLbl}</text>`;

  // Draw ties first, then xh wins, then med wins on top
  const order = { tie: 0, xh: 1, med: 2 };
  const sorted = [...pts].sort((a, b) => order[a.w] - order[b.w]);
  const callouts = blogGptMetric === "lines" ? {
    "lucianodato__libspecbleach-83": ["libspecbleach-83", 10, -8, "start"],
    "TheYahya__enola-50":            ["enola-50",        -10, -8, "end"],
  } : blogGptMetric === "steps" ? {
    "lucianodato__libspecbleach-83": ["libspecbleach-83", 10, -8, "start"],
    "TheYahya__enola-50":            ["enola-50",         10,  4, "start"],
  } : {
    "lucianodato__libspecbleach-83": ["libspecbleach-83", 10, -8, "start"],
    "TheYahya__enola-50":            ["enola-50",         10, 14, "start"],
  };

  sorted.forEach(p => {
    const xv = p[cfg.xk], yv = p[cfg.yk];
    const cx = X(xv), cy = Y(yv);
    const diagY = cfg.showDiag ? Y(Math.min(maxY, xv)) : B;
    const isWin = p.w !== "tie";
    const col = p.w === "med" ? "#dc2626" : (p.w === "xh" ? "#0f766e" : "#94a3b8");
    const r = p.w === "med" ? 6.2 : (p.w === "xh" ? 6.0 : 3.8);
    const op = isWin ? 0.92 : 0.45;
    const lbl = callouts[p.t];
    svg += `<g class="gptDotGrp ${p.w}" data-task="${p.t}">
      <line class="gptDrop" x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${diagY.toFixed(1)}" stroke="${col}" stroke-width="1.6" stroke-dasharray="3 3"/>
      <circle class="gptHalo" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r + 5).toFixed(1)}" fill="${col}"/>
      <circle class="gptDot" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="${col}" fill-opacity="${op}" stroke="#fff" stroke-width="${isWin ? 1.8 : 0.9}"/>
      <circle class="gptHit" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="12" fill="transparent"/>
      ${lbl ? `<text class="gptCallout" x="${(cx + lbl[1]).toFixed(1)}" y="${(cy + lbl[2]).toFixed(1)}" text-anchor="${lbl[3]}" fill="${col}" font-size="11.5" font-weight="650">${lbl[0]}</text>` : ""}
    </g>`;
  });

  svg += `</svg>`;
  el.innerHTML = svg;

  el.querySelectorAll(".gptDotGrp").forEach(g => {
    const t = g.dataset.task;
    g.onmouseenter = () => { blogActiveGptTask = t; updateGptHighlight(); };
    g.onmouseleave = () => { blogActiveGptTask = null; updateGptHighlight(); };
  });
  updateGptHighlight();
}

function updateGptHighlight() {
  const svg = $("#gptChart svg");
  if (!svg) return;
  const sel = blogActiveGptTask;
  svg.classList.toggle("hasFocus", !!sel);
  svg.querySelectorAll(".gptDotGrp").forEach(g => {
    const on = g.dataset.task === sel;
    g.classList.toggle("focused", on);
    if (on) svg.appendChild(g);
  });
  const ro = $("#gptReadout");
  if (!sel) {
    ro.innerHTML = "Hover any dot to compare medium vs. xhigh on that task. Switch tabs above to compare patch size, steps, and thinking tokens.";
    return;
  }
  const p = (BLOG_DATA.gpt_paired || []).find(x => x.t === sel);
  const col = p.w === "med" ? "#dc2626" : (p.w === "xh" ? "#0f766e" : "#64748b");
  const tag = p.w === "med" ? "Medium won" : (p.w === "xh" ? "xhigh won" : "Same score");
  const pctDiff = p.ml > 0 ? Math.round(((p.xl - p.ml) / p.ml) * 100) : 0;
  const sign = pctDiff >= 0 ? "+" : "";
  ro.innerHTML = `<span class="roSwatch" style="background:${col}"></span><b>${p.t}</b> · <b>${tag}</b> (${p.mp}/3 &rarr; ${p.xp}/3) · Patch <b>${p.ml} &rarr; ${p.xl} lines</b> (${sign}${pctDiff}%) · Steps <b>${p.ms} &rarr; ${p.xs}</b> · Thinking <b>${p.mr}K &rarr; ${p.xr}K</b>`;
}

function buildStepSection() {
  const chips = $("#stepChips");
  chips.innerHTML = BLOG_DATA.models.map(m =>
    `<button class="modelChip" data-slug="${m.slug}" style="--cc:${blogColor(m.slug)}"><i></i>${BLOG_SHORT[m.slug]}</button>`
  ).join("");
  chips.querySelectorAll(".modelChip").forEach(btn => {
    const s = btn.dataset.slug;
    btn.onmouseenter = () => { blogActiveStep = s; updateStepHighlight(); };
    btn.onmouseleave = () => { blogActiveStep = null; updateStepHighlight(); };
    btn.onclick = () => {
      blogPinnedStep = blogPinnedStep === s ? null : s;
      updateStepHighlight();
    };
  });
  drawStepChart();
}

function drawStepChart() {
  const el = $("#stepChart");
  if (!el) return;
  const w = Math.max(540, el.clientWidth || 860);
  const h = w < 640 ? 310 : 370;
  const L = 52, R = w - 26, T = 26, B = h - 46;
  const grid = BLOG_DATA.grid;
  const isDensity = blogStepMode === "density";
  const maxY = isDensity
    ? Math.max(...BLOG_DATA.models.flatMap(m => m.kde)) * 1.12
    : 100;
  const X = v => L + (R - L) * (v / 300);
  const Y = v => B - (B - T) * (v / maxY);

  let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" class="blogSvg">`;
  const yTicks = isDensity ? [0, maxY * 0.25, maxY * 0.5, maxY * 0.75, maxY] : [0, 25, 50, 75, 100];
  yTicks.forEach(yv => {
    const py = Y(yv).toFixed(1);
    svg += `<line x1="${L}" y1="${py}" x2="${R}" y2="${py}" stroke="#eef1f6" stroke-width="1"/>`;
    if (!isDensity) {
      svg += `<text x="${L - 10}" y="${Number(py) + 4}" text-anchor="end" fill="#64748b" font-size="11">${yv}%</text>`;
    }
  });
  if (isDensity) {
    svg += `<text x="${L - 10}" y="${T + 6}" text-anchor="end" fill="#64748b" font-size="11">High</text>`;
    svg += `<text x="${L - 10}" y="${B}" text-anchor="end" fill="#64748b" font-size="11">0</text>`;
  }
  [0, 50, 100, 150, 200, 250, 300].forEach(xv => {
    const px = X(xv).toFixed(1);
    svg += `<line x1="${px}" y1="${T}" x2="${px}" y2="${B}" stroke="#f3f5f9" stroke-width="1"/>`;
    svg += `<text x="${px}" y="${B + 18}" text-anchor="middle" fill="#64748b" font-size="11">${xv === 300 ? "300+" : xv}</text>`;
  });
  svg += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="#d8dee9" stroke-width="1.2"/>`;
  svg += `<text x="${(L + R) / 2}" y="${h - 8}" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">Agent steps per task (capped at 300)</text>`;
  svg += `<text x="14" y="${T - 8}" text-anchor="start" fill="#475569" font-size="11.5" font-weight="600">${isDensity ? "Share of runs" : "Runs finished (%)"}</text>`;

  BLOG_DATA.models.forEach(m => {
    const vals = isDensity ? m.kde : m.ecdf;
    const col = blogColor(m.slug);
    const pts = grid.map((gx, idx) => `${X(gx).toFixed(1)},${Y(vals[idx]).toFixed(1)}`).join(" ");
    const areaPts = `${X(0).toFixed(1)},${B.toFixed(1)} ${pts} ${X(300).toFixed(1)},${B.toFixed(1)}`;
    const dash = m.effort === "medium" ? 'stroke-dasharray="5 3"' : "";
    const mx = X(Math.min(300, m.steps_med)).toFixed(1);
    const gi = Math.min(grid.length - 1, Math.round(Math.min(300, m.steps_med) / 5));
    const my = Y(vals[gi]).toFixed(1);

    svg += `<g class="stepCurve" data-slug="${m.slug}" style="--cc:${col}">
      <polygon class="stepArea" points="${areaPts}" fill="${col}"/>
      <line class="stepMedLine" x1="${mx}" y1="${my}" x2="${mx}" y2="${B}" stroke="${col}" stroke-dasharray="3 3" stroke-width="1.5"/>
      <circle class="stepMedDot" cx="${mx}" cy="${my}" r="4.5" fill="${col}" stroke="#fff" stroke-width="1.8"/>
      <polyline class="stepLine" points="${pts}" fill="none" stroke="${col}" ${dash} stroke-linejoin="round" stroke-linecap="round"/>
      <polyline class="stepHit" points="${pts}" fill="none" stroke="transparent" stroke-width="14"/>
    </g>`;
  });
  svg += `</svg>`;
  el.innerHTML = svg;

  el.querySelectorAll(".stepCurve").forEach(g => {
    const s = g.dataset.slug;
    g.onmouseenter = () => { blogActiveStep = s; updateStepHighlight(); };
    g.onmouseleave = () => { blogActiveStep = null; updateStepHighlight(); };
    g.onclick = () => {
      blogPinnedStep = blogPinnedStep === s ? null : s;
      updateStepHighlight();
    };
  });
  updateStepHighlight();
}

function updateStepHighlight() {
  const sel = blogActiveStep || blogPinnedStep;
  const svg = $("#stepChart svg");
  if (!svg) return;
  svg.classList.toggle("hasFocus", !!sel);
  svg.querySelectorAll(".stepCurve").forEach(g => {
    const on = g.dataset.slug === sel;
    g.classList.toggle("focused", on);
    if (on) svg.appendChild(g);
  });
  $("#stepChips").querySelectorAll(".modelChip").forEach(btn => {
    const s = btn.dataset.slug;
    btn.classList.toggle("focused", s === sel);
    btn.classList.toggle("dimmed", !!sel && s !== sel);
    btn.classList.toggle("pinned", s === blogPinnedStep);
  });
  const ro = $("#stepReadout");
  if (!sel) {
    ro.innerHTML = "Hover a curve or model button to see its median steps, 90th percentile (P90), and passing vs. failing step counts. Click to pin.";
    return;
  }
  const m = BLOG_DATA.models.find(x => x.slug === sel);
  ro.innerHTML = `<span class="roSwatch" style="background:${blogColor(sel)}"></span><b>${m.model}</b> <span class="effort">${blogEffortTag(m)}</span> · Median <b>${m.steps_med}</b> · Avg <b>${m.steps_mean}</b> · P90 <b>${m.steps_p90}</b> · Pass median <b>${m.steps_pass_med}</b> vs. Fail <b>${m.steps_fail_med}</b> · Pass rate <b>${m.mean_pct.toFixed(2)}%</b>`;
}

function buildWorkSection() {
  const wrap = $("#workChart");
  if (!wrap) return;
  const rows = BLOG_DATA.models.map(m => {
    const col = blogColor(m.slug);
    const segs = [
      { cat: "read",  pct: m.read_pct,  bg: "#5b8def", txt: m.read_pct >= 10 ? `${Math.round(m.read_pct)}%` : "" },
      { cat: "edit",  pct: m.edit_pct,  bg: "#e07a5f", txt: m.edit_pct >= 10 ? `${Math.round(m.edit_pct)}%` : "" },
      { cat: "test",  pct: m.test_pct,  bg: "#1b9e77", txt: m.test_pct >= 9  ? `${Math.round(m.test_pct)}%` : "" },
      { cat: "other", pct: m.other_pct, bg: "#cbd5e1", txt: m.other_pct >= 10 ? `${Math.round(m.other_pct)}%` : "" },
    ];
    const barHtml = segs.map(s =>
      `<span class="workSeg" data-cat="${s.cat}" style="width:${s.pct}%;background:${s.bg}">${s.txt}</span>`
    ).join("");
    const hiEdit = m.first_edit_pct >= 50 ? " isHi" : "";
    const hiLoop = m.avg_cycles >= 14 ? " isHi" : "";
    const hiCmd  = m.cmd_per_step >= 2 ? " isHi" : "";
    return `<div class="workRow" data-slug="${m.slug}">
      <div class="workModel"><span class="roSwatch" style="background:${col}"></span><b>${m.model}</b> <span class="effort">${blogEffortTag(m)}</span></div>
      <div class="workBar">${barHtml}</div>
      <div class="workNum${hiEdit}">${Math.round(m.first_edit_pct)}%</div>
      <div class="workNum${hiLoop}">${m.avg_cycles.toFixed(1)}</div>
      <div class="workNum${hiCmd}">${m.cmd_per_step.toFixed(2)}x</div>
    </div>`;
  }).join("");

  wrap.innerHTML = `<div class="workTable" id="workTable">
    <div class="workHead">
      <div>Model</div>
      <div>Share of shell commands (Read / Edit / Test / Other)</div>
      <div title="Median point in the run when the first code edit happens">First edit</div>
      <div title="Average number of edit-then-test cycles per task">Edit-test loops</div>
      <div title="Average shell commands issued per agent step">Cmds / step</div>
    </div>
    ${rows}
  </div>`;

  wrap.querySelectorAll(".workRow").forEach(row => {
    const s = row.dataset.slug;
    row.onmouseenter = () => { blogActiveWork = s; updateWorkHighlight(); };
    row.onmouseleave = () => { blogActiveWork = null; updateWorkHighlight(); };
  });
  $("#workLegend").querySelectorAll(".workLegBtn").forEach(btn => {
    const c = btn.dataset.cat;
    btn.onmouseenter = () => { blogActiveWorkCat = c; updateWorkHighlight(); };
    btn.onmouseleave = () => { blogActiveWorkCat = null; updateWorkHighlight(); };
  });
}

function updateWorkHighlight() {
  const tbl = $("#workTable");
  if (!tbl) return;
  tbl.classList.toggle("hasRowFocus", !!blogActiveWork);
  tbl.classList.toggle("hasCatFocus", !!blogActiveWorkCat);
  tbl.querySelectorAll(".workRow").forEach(r => {
    r.classList.toggle("focused", r.dataset.slug === blogActiveWork);
  });
  tbl.querySelectorAll(".workSeg").forEach(seg => {
    seg.classList.toggle("focused", seg.dataset.cat === blogActiveWorkCat);
  });
  $("#workLegend").querySelectorAll(".workLegBtn").forEach(btn => {
    btn.classList.toggle("focused", btn.dataset.cat === blogActiveWorkCat);
    btn.classList.toggle("dimmed", !!blogActiveWorkCat && btn.dataset.cat !== blogActiveWorkCat);
  });

  const ro = $("#workReadout");
  if (blogActiveWork) {
    const m = BLOG_DATA.models.find(x => x.slug === blogActiveWork);
    ro.innerHTML = `<span class="roSwatch" style="background:${blogColor(m.slug)}"></span><b>${m.model}</b> <span class="effort">${blogEffortTag(m)}</span> · Read <b>${m.read_pct}%</b> · Edit <b>${m.edit_pct}%</b> · Test <b>${m.test_pct}%</b> · First edit at <b>${Math.round(m.first_edit_pct)}%</b> of run · <b>${m.avg_cycles.toFixed(1)}</b> edit-test loops · <b>${m.cmd_per_step.toFixed(2)}</b> cmds/step (${Math.round(m.multi_cmd_pct)}% parallel)`;
  } else if (blogActiveWorkCat) {
    const meta = {
      read:  ["Read & search", "reading files, grepping code, and checking git history"],
      edit:  ["Edit code", "writing or patching source files"],
      test:  ["Test & build", "running test suites, compilers, linters, or type checks"],
      other: ["Other", "helper scripts and waiting on background builds"],
    }[blogActiveWorkCat];
    const key = blogActiveWorkCat + "_pct";
    const sorted = [...BLOG_DATA.models].sort((a, b) => b[key] - a[key]);
    const hi = sorted[0], lo = sorted[sorted.length - 1];
    ro.innerHTML = `<b>${meta[0]}</b> (${meta[1]}) · Highest: <b>${BLOG_SHORT[hi.slug]}</b> (${hi[key]}%) · Lowest: <b>${BLOG_SHORT[lo.slug]}</b> (${lo[key]}%)`;
  } else {
    ro.innerHTML = "Hover a model row or legend item to see its reading/editing/testing mix, when it makes its first edit, how many edit-test loops it runs, and commands per step.";
  }
}

function buildDnaSection() {
  const chips = $("#dnaChips");
  chips.innerHTML = BLOG_DATA.models.map(m =>
    `<button class="modelChip" data-slug="${m.slug}" style="--cc:${blogColor(m.slug)}"><i></i>${BLOG_SHORT[m.slug]}</button>`
  ).join("");
  chips.querySelectorAll(".modelChip").forEach(btn => {
    const s = btn.dataset.slug;
    btn.onmouseenter = () => { blogActiveDna = s; updateDnaHighlight(); };
    btn.onmouseleave = () => { blogActiveDna = null; updateDnaHighlight(); };
    btn.onclick = () => {
      blogPinnedDna = blogPinnedDna === s ? null : s;
      updateDnaHighlight();
    };
  });
  drawDnaChart();
}

function drawDnaChart() {
  const el = $("#dnaChart");
  if (!el) return;
  const w = Math.max(540, el.clientWidth || 860);
  const h = w < 640 ? 330 : 390;
  const L = 58, R = w - 34, T = 30, B = h - 50;
  const X = v => L + (R - L) * ((v - 4) / (42 - 4));
  const Y = v => B - (B - T) * ((v - 20) / (305 - 20));

  let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" class="blogSvg">`;
  const qx = X(21).toFixed(1), qy = Y(140).toFixed(1);
  svg += `<rect x="${L}" y="${T}" width="${(Number(qx)-L).toFixed(1)}" height="${(Number(qy)-T).toFixed(1)}" fill="#f8fafc"/>`;
  svg += `<rect x="${qx}" y="${qy}" width="${(R-Number(qx)).toFixed(1)}" height="${(B-Number(qy)).toFixed(1)}" fill="#faf8ff"/>`;
  svg += `<text x="${L + 12}" y="${T + 18}" fill="#94a3b8" font-size="11.5" font-style="italic" font-weight="600">↖ Few edits, big changes</text>`;
  svg += `<text x="${R - 12}" y="${B - 8}" text-anchor="end" fill="#94a3b8" font-size="11.5" font-style="italic" font-weight="600">Many small edits ↘</text>`;

  [50, 100, 150, 200, 250, 300].forEach(yv => {
    const py = Y(yv).toFixed(1);
    svg += `<line x1="${L}" y1="${py}" x2="${R}" y2="${py}" stroke="#eef1f6"/>`;
    svg += `<text x="${L - 10}" y="${Number(py) + 4}" text-anchor="end" fill="#64748b" font-size="11">${yv}</text>`;
  });
  [10, 15, 20, 25, 30, 35, 40].forEach(xv => {
    const px = X(xv).toFixed(1);
    svg += `<line x1="${px}" y1="${T}" x2="${px}" y2="${B}" stroke="#f3f5f9"/>`;
    svg += `<text x="${px}" y="${B + 18}" text-anchor="middle" fill="#64748b" font-size="11">${xv}</text>`;
  });
  svg += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="#d8dee9" stroke-width="1.2"/>`;
  svg += `<text x="${(L + R) / 2}" y="${h - 8}" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">Avg. edit steps per task</text>`;
  svg += `<text x="14" y="${T - 10}" text-anchor="start" fill="#475569" font-size="11.5" font-weight="600">Avg. changed lines per edit step</text>`;

  const lblOff = {
    "claude-opus-5.6_medium":   [18,  4,  "start"],
    "gemini-4-neon_high":       [18,  4,  "start"],
    "claude-opus-5.6_xhigh":    [18,  4,  "start"],
    "gpt-6.3-astra_medium":     [-16, -6, "end"],
    "claude-opus-5.5_medium":   [16,  5,  "start"],
    "gpt-6.3-astra_xhigh":      [18,  14, "start"],
    "gpt-6-luna_medium":        [-15, 16, "end"],
    "claude-opus-5.5_xhigh":    [-18, -10,"end"],
    "deepseek-v4.1-flash_high": [-24, 5,  "end"],
  };

  BLOG_DATA.models.forEach(m => {
    const cx = X(m.avg_edits);
    const cy = Y(m.loc_per_edit);
    const r = Math.max(7, Math.min(18, 4.5 + m.avg_tests * 0.72));
    const col = blogColor(m.slug);
    const [dx, dy, anch] = lblOff[m.slug] || [14, 4, "start"];
    svg += `<g class="dnaNode" data-slug="${m.slug}" style="--cc:${col}">
      <circle class="dnaHalo" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r + 6).toFixed(1)}" fill="${col}" opacity="0"/>
      <circle class="dnaDot" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${col}" fill-opacity="0.86" stroke="#fff" stroke-width="2"/>
      <text class="dnaLabel" x="${(cx + dx).toFixed(1)}" y="${(cy + dy).toFixed(1)}" text-anchor="${anch}" fill="${col}" font-size="12" font-weight="650">${BLOG_SHORT[m.slug]}</text>
    </g>`;
  });
  svg += `</svg>`;
  el.innerHTML = svg;

  el.querySelectorAll(".dnaNode").forEach(g => {
    const s = g.dataset.slug;
    g.onmouseenter = () => { blogActiveDna = s; updateDnaHighlight(); };
    g.onmouseleave = () => { blogActiveDna = null; updateDnaHighlight(); };
    g.onclick = () => {
      blogPinnedDna = blogPinnedDna === s ? null : s;
      updateDnaHighlight();
    };
  });
  updateDnaHighlight();
}

function updateDnaHighlight() {
  const sel = blogActiveDna || blogPinnedDna;
  const svg = $("#dnaChart svg");
  if (!svg) return;
  svg.classList.toggle("hasFocus", !!sel);
  svg.querySelectorAll(".dnaNode").forEach(g => {
    const on = g.dataset.slug === sel;
    g.classList.toggle("focused", on);
    if (on) svg.appendChild(g);
  });
  $("#dnaChips").querySelectorAll(".modelChip").forEach(btn => {
    const s = btn.dataset.slug;
    btn.classList.toggle("focused", s === sel);
    btn.classList.toggle("dimmed", !!sel && s !== sel);
    btn.classList.toggle("pinned", s === blogPinnedDna);
  });
  const ro = $("#dnaReadout");
  if (!sel) {
    ro.innerHTML = "Hover any circle or model button to compare edit count, lines per edit, test runs, and reasoning tokens per step. Click to pin.";
    return;
  }
  const m = BLOG_DATA.models.find(x => x.slug === sel);
  ro.innerHTML = `<span class="roSwatch" style="background:${blogColor(sel)}"></span><b>${m.model}</b> <span class="effort">${blogEffortTag(m)}</span> · <b>${m.avg_edits}</b> edits/task · <b>${m.loc_per_edit}</b> lines/edit · <b>${m.avg_tests}</b> test runs/task · <b>${Math.round(m.reas_per_step)}</b> reasoning tokens/step · Pass <b>${m.mean_pct.toFixed(2)}%</b> ($${m.cost.toFixed(2)})`;
}

function heatBg(val) {
  const t = Math.max(0, Math.min(1, val / 100));
  const r = Math.round(244 - t * (244 - 20));
  const g = Math.round(247 - t * (247 - 126));
  const b = Math.round(246 - t * (246 - 104));
  const fg = t > 0.50 ? "#ffffff" : "#1e293b";
  return `background:rgb(${r},${g},${b});color:${fg}`;
}

function buildLangHeatmap() {
  const wrap = $("#langHeatmap");
  if (!wrap) return;
  const langs = BLOG_DATA.languages;
  const colMax = {};
  langs.forEach(l => {
    colMax[l.key] = Math.max(...BLOG_DATA.models.map(m => m.langs[l.key]));
  });

  let html = `<table class="heatTable" id="heatTable"><thead><tr>
    <th class="heatModelCol">Model</th>
    ${langs.map(l => `<th class="heatColHead" data-col="${l.key}"><b>${l.label}</b><small>${l.n} tasks · ${l.med_files} files</small></th>`).join("")}
    <th class="heatColHead" data-col="overall"><b>Overall</b><small>80 tasks</small></th>
  </tr></thead><tbody>`;

  BLOG_DATA.models.forEach(m => {
    const col = blogColor(m.slug);
    html += `<tr data-row="${m.slug}">
      <td class="heatModelCell" data-row="${m.slug}"><span class="roSwatch" style="background:${col}"></span><b>${m.model}</b> <span class="effort">${blogEffortTag(m)}</span></td>`;
    langs.forEach(l => {
      const v = m.langs[l.key];
      const best = Math.abs(v - colMax[l.key]) < 0.05 ? " isBest" : "";
      html += `<td class="heatCell${best}" data-row="${m.slug}" data-col="${l.key}" style="${heatBg(v)}">${v.toFixed(1)}%</td>`;
    });
    html += `<td class="heatOverall" data-row="${m.slug}" data-col="overall"><b>${m.mean_pct.toFixed(1)}%</b></td></tr>`;
  });
  html += `</tbody></table>`;
  wrap.innerHTML = html;

  const tbl = $("#heatTable");
  tbl.querySelectorAll("[data-row], [data-col]").forEach(el => {
    el.onmouseenter = () => {
      blogHeatRow = el.dataset.row || null;
      blogHeatCol = el.dataset.col || null;
      updateHeatHighlight();
    };
  });
  tbl.onmouseleave = () => {
    blogHeatRow = null;
    blogHeatCol = null;
    updateHeatHighlight();
  };
}

function updateHeatHighlight() {
  const tbl = $("#heatTable");
  if (!tbl) return;
  const has = !!(blogHeatRow || blogHeatCol);
  tbl.classList.toggle("hasFocus", has);
  tbl.querySelectorAll("th[data-col], td[data-row]").forEach(el => {
    const rMatch = blogHeatRow && el.dataset.row === blogHeatRow;
    const cMatch = blogHeatCol && el.dataset.col === blogHeatCol;
    const exact = blogHeatRow && blogHeatCol && rMatch && cMatch;
    el.classList.toggle("focused", !!(rMatch || cMatch));
    el.classList.toggle("exact", !!exact);
  });

  const ro = $("#langReadout");
  if (blogHeatRow && blogHeatCol && blogHeatCol !== "overall") {
    const m = BLOG_DATA.models.find(x => x.slug === blogHeatRow);
    const l = BLOG_DATA.languages.find(x => x.key === blogHeatCol);
    const v = m.langs[l.key];
    ro.innerHTML = `<span class="roSwatch" style="background:${blogColor(m.slug)}"></span><b>${m.model}</b> (${blogEffortTag(m)}) on <b>${l.label}</b> (${l.n} tasks, median ${l.med_files} files, avg ${l.avg_loc.toLocaleString()} lines): <b>${v.toFixed(1)}%</b>`;
  } else if (blogHeatRow) {
    const m = BLOG_DATA.models.find(x => x.slug === blogHeatRow);
    ro.innerHTML = `<span class="roSwatch" style="background:${blogColor(m.slug)}"></span><b>${m.model}</b> (${blogEffortTag(m)}) · Overall <b>${m.mean_pct.toFixed(2)}%</b> · Avg <b>${m.steps_mean}</b> steps · <b>$${m.cost.toFixed(2)}</b>/task`;
  } else if (blogHeatCol && blogHeatCol !== "overall") {
    const l = BLOG_DATA.languages.find(x => x.key === blogHeatCol);
    const best = Math.max(...BLOG_DATA.models.map(m => m.langs[l.key]));
    const tops = BLOG_DATA.models.filter(m => Math.abs(m.langs[l.key] - best) < 0.05).map(m => BLOG_SHORT[m.slug]).join(", ");
    ro.innerHTML = `<b>${l.label}</b> (${l.n} tasks · median ${l.med_files} files · avg ${l.avg_loc.toLocaleString()} changed lines) · Best: <b>${best.toFixed(1)}%</b> (${tops})`;
  } else {
    ro.innerHTML = "Hover any cell, model, or language column to compare average pass rates (3 runs each) across all 7 languages.";
  }
}

window.addEventListener("resize", () => {
  if ($("#stepChart")) drawStepChart();
  if ($("#dnaChart")) drawDnaChart();
  if ($("#gptChart")) drawGptChart();
});
