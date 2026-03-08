{\rtf1\ansi\ansicpg1252\cocoartf2868
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 var canvas = new fabric.Canvas('canvas');\
\
let basePrice = 20;\
let extraCost = 5;\
let itemsAdded = 0;\
\
fabric.Image.fromURL('shirts/tshirt-front.png', function(img) \{\
\
img.selectable = false;\
canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas), \{\
scaleX: canvas.width / img.width,\
scaleY: canvas.height / img.height\
\});\
\
\});\
\
function front()\{\
\
fabric.Image.fromURL('shirts/tshirt-front.png', function(img)\{\
\
img.selectable = false;\
canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas), \{\
scaleX: canvas.width / img.width,\
scaleY: canvas.height / img.height\
\});\
\
\});\
\
\}\
\
function back()\{\
\
fabric.Image.fromURL('shirts/tshirt-back.png', function(img)\{\
\
img.selectable = false;\
canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas), \{\
scaleX: canvas.width / img.width,\
scaleY: canvas.height / img.height\
\});\
\
\});\
\
\}\
\
function addDesign(url)\{\
\
fabric.Image.fromURL(url,function(img)\{\
\
img.set(\{\
left:200,\
top:200,\
scaleX:0.3,\
scaleY:0.3\
\});\
\
canvas.add(img);\
\
updatePrice();\
\
\});\
\
\}\
\
function addText()\{\
\
let text = document.getElementById("textInput").value;\
let font = document.getElementById("fontSelect").value;\
\
let fabricText = new fabric.Text(text,\{\
left:200,\
top:300,\
fontFamily:font,\
fill:'black'\
\});\
\
canvas.add(fabricText);\
\
updatePrice();\
\
\}\
\
function updatePrice()\{\
\
itemsAdded++;\
\
let price = basePrice;\
\
if(itemsAdded > 1)\{\
\
price += (itemsAdded-1) * extraCost;\
\
\}\
\
document.getElementById("price").innerText = price;\
\
\}}