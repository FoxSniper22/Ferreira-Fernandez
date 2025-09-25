var APP_DATA = {
  "scenes": [
    {
      "id": "0-panorama3_001",
      "name": "Panorama3_001",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.055518354375463375,
          "pitch": 0.09383733474169631,
          "rotation": 0,
          "target": "1-panorama4"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.165026799736527,
          "pitch": 0.07186399722667502,
          "title": "Escaleras de madera",
          "text": "Estas escaleras tienen como objetivo llegar a ningún lado."
        },
        {
          "yaw": 3.1238755380229923,
          "pitch": -0.008131634538356636,
          "title": "Entrada principal",
          "text": "Por medio de una gran puerta de madera."
        },
        {
          "yaw": -1.6476916533363255,
          "pitch": -0.1981563798502748,
          "title": "Entrepiso",
          "text": "En esta zona se encuentra la cocina."
        }
      ]
    },
    {
      "id": "1-panorama4",
      "name": "Panorama4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.8803534911014665,
          "pitch": 0.14188859381214058,
          "rotation": 0,
          "target": "0-panorama3_001"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.40996393460711644,
          "pitch": 0.4221891356164349,
          "title": "Living",
          "text": "<br>"
        }
      ]
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
