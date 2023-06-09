// import { Injectable } from '@angular/core';
// import { Component, OnInit } from '@angular/core';
// import {AnimationController, Platform} from '@ionic/angular';
// import { MenuController, MenuType } from '@ionic/angular';
// import { AnimationBuilder, Animation } from '@ionic/angular';
// @Injectable()
// export class ExtendMenuProvider {
//   constructor() {}
// }
//
// // Default 3D menu type
// class Menu3DType extends MenuType {
//   constructor(menu: MenuController, plt: Platform, private animationCtrl: AnimationController) {
//     super(plt);
//
//     // const scale = 0.8;
//     // const correction = (plt.width() - (scale * plt.width())) / 2;
//     // const contentOpenedX = ((plt.width() - correction - 100) * (menu.isRightSide ? -1 : 1)) + 'px';
//     // const contentAni = new Animation(plt, menu.getContentElement());
//     //
//     // contentAni.fromTo('translateX', '0px', contentOpenedX);
//     // contentAni.fromTo('scale', '1', scale);
//     // this.ani.add(contentAni);
//
//
//     const scale = 0.8;
//     const correction = (plt.width() - (scale * plt.width())) / 2;
//     const width = plt.width() - correction - 100;
//     const direction = true ? -1 : 1;
//     const contentOpenedX = (width * direction) + 'px';
//
//     const contentAni = this.animationCtrl.create()
//       .duration(300)
//       .fromTo('translateX', '0px', contentOpenedX)
//       .fromTo('scale', '1', `${scale}`)
//       .easing('ease-out');
//
//     this.ani.add(contentAni);
//
//     contentAni.play();
//   }
// }
// MenuController.registerType('3d', Menu3DType);
//
// // 3D open type
// class Menu3DOpenType extends MenuType {
//   constructor(menu: MenuController, plt: Platform) {
//     super(plt);
//
//     const contentOpenedX = (menu.width() * (menu.isRightSide ? -1 : 1)) + 'px';
//     const menuAni = new Animation(plt, menu.getMenuElement());
//     const contentAni = new Animation(plt, menu.getContentElement());
//
//     menuAni.fromTo('translateX', '-50%', '0');
//     menuAni.fromTo('perspective', '100em', '0');
//     menuAni.fromTo('rotateY', '90deg', '0');
//     this.ani.add(menuAni);
//
//     contentAni.fromTo('translateX', '0', contentOpenedX);
//     this.ani.add(contentAni);
//   }
// }
// MenuController.registerType('3d-open', Menu3DOpenType);
//
// // 3D skew type
// class Menu3DSkewType extends MenuType {
//   constructor(menu: MenuController, plt: Platform) {
//     super(plt);
//
//     const contentOpenedX = (menu.width() * (menu.isRightSide ? -1 : 1)) + 'px';
//     const menuAni = new Animation(plt, menu.getMenuElement());
//     const contentAni = new Animation(plt, menu.getContentElement());
//
//     menuAni.fromTo('translateX', '-50%', '0');
//     menuAni.fromTo('perspective', '100em', '0');
//     menuAni.fromTo('rotateY', '-90deg', '0');
//     this.ani.add(menuAni);
//
//     contentAni.fromTo('translateX', '0', contentOpenedX);
//     contentAni.fromTo('rotateY', '0', '45deg');
//     this.ani.add(contentAni);
//
//     menu.getContentElement().parentElement.style.perspective = (plt.width() * 2) + 'px';
//     menu.getContentElement().style.transformOrigin = '0 50%';
//   }
// }
// MenuController.registerType('3d-skew', Menu3DSkewType);
//
// // 3D fall down type
// class Menu3DFallDownType extends MenuType {
//   constructor(menu: MenuController, plt: Platform) {
//     super(plt);
//
//     const contentOpenedX = (menu.width() * (menu.isRightSide ? -1 : 1)) + 'px';
//     const menuAni = new Animation(plt, menu.getMenuElement());
//     const contentAni = new Animation(plt, menu.getContentElement());
//
//     menuAni.fromTo('translateY', '-100%', '0');
//     this.ani.add(menuAni);
//
//     contentAni.fromTo('translateX', '0', contentOpenedX);
//     this.ani.add(contentAni);
//   }
// }
// MenuController.registerType('3d-fall-down', Menu3DFallDownType);
//
// // 3D float up type
// class Menu3DFloatUpType extends MenuType {
//   constructor(menu: MenuController, plt: Platform) {
//     super(plt);
//
//     const contentOpenedX = (menu.width() * (menu.isRightSide ? -1 : 1)) + 'px';
//     const menuAni = new Animation(plt, menu.getMenuElement());
//     const contentAni = new Animation(plt, menu.getContentElement());
//
//     menuAni.fromTo('translateY', '100%', '0');
//     this.ani.add(menuAni);
//
//     contentAni.fromTo('translateX', '0', contentOpenedX);
//     this.ani.add(contentAni);
//   }
// }
// MenuController.registerType('3d-float-up', Menu3DFloatUpType);
//
// //3D scale back type
// class Menu3DScaleBackType extends MenuType {
//   constructor(menu: MenuController, plt: Platform) {
//     super(plt);
//
//     const scale = 0.8;
//     const correction = (plt.width() - (scale * plt.width())) / 2;
//     const contentOpenedX = ((plt.width() - correction - 60) * (menu.isRightSide ? -1 : 1)) + 'px';
//     const menuAni = new Animation(plt, menu.getMenuElement());
//     const contentAni = new Animation(plt, menu.getContentElement());
//     const backdropApi = new Animation(plt, menu.getBackdropElement());
//
//     menuAni.fromTo('translateX', '-100%', '0');
//     this.ani.add(menuAni);
//
//     contentAni.fromTo('translateX', '0', contentOpenedX);
//     contentAni.fromTo('scale', '1', scale);
//     contentAni.fromTo('rotateY', '0', '-45deg');
//     this.ani.add(contentAni);
//
//     backdropApi.fromTo('opacity', 0.01, 0.35);
//     this.ani.add(backdropApi);
//
//     menu.getContentElement().parentElement.style.perspective = (plt.width() * 3) + 'px';
//     menu.getContentElement().style.zIndex = '-2';
//
//   }
// }
// MenuController.registerType('3d-scale-back', Menu3DScaleBackType);
//
// // 3D scale up type
// class Menu3DScaleUpType extends MenuType {
//   constructor(menu: MenuController, plt: Platform) {
//     super(plt);
//
//     const contentOpenedX = (menu.width() * (menu.isRightSide ? -1 : 1)) + 'px';
//     const menuAni = new Animation(plt, menu.getMenuElement());
//     const contentAni = new Animation(plt, menu.getContentElement());
//
//     menuAni.fromTo('translateX', '-25%', '0');
//     menuAni.fromTo('scale', '0.5', '1');
//     this.ani.add(menuAni);
//
//     contentAni.fromTo('translateX', '0', contentOpenedX);
//     this.ani.add(contentAni);
//   }
// }
// MenuController.registerType('3d-scale-up', Menu3DScaleUpType);
//
// // 3D rotate out type
// class Menu3DRotateOutType extends MenuType {
//   constructor(menu: MenuController, plt: Platform) {
//     super(plt);
//
//     const contentOpenedX = (menu.width() * (menu.isRightSide ? -1 : 1)) + 'px';
//     const menuAni = new Animation(plt, menu.getMenuElement());
//     const contentAni = new Animation(plt, menu.getContentElement());
//
//     menuAni.fromTo('translateX', '-100%', '0');
//     menuAni.fromTo('perspective', '100em', '0');
//     menuAni.fromTo('rotateY', '-90deg', '0');
//     this.ani.add(menuAni);
//
//     contentAni.fromTo('translateX', '0', contentOpenedX);
//     this.ani.add(contentAni);
//   }
// }
// MenuController.registerType('3d-rotate-out', Menu3DRotateOutType);
//
// // 3D reverse slide type
// class Menu3DReverseSlideType extends MenuType {
//   constructor(menu: MenuController, plt: Platform) {
//     super(plt);
//
//     const contentOpenedX = (menu.width() * (menu.isRightSide ? -1 : 1)) + 'px';
//     const menuAni = new Animation(plt, menu.getMenuElement());
//     const contentAni = new Animation(plt, menu.getContentElement());
//
//     menuAni.fromTo('translateX', '100%', '0');
//     this.ani.add(menuAni);
//
//     contentAni.fromTo('translateX', '0', contentOpenedX);
//     this.ani.add(contentAni);
//   }
// }
// MenuController.registerType('3d-reverse-slide', Menu3DReverseSlideType);
//
// // 3D content down type
// class Menu3DContentDownType extends MenuType {
//   constructor(menu: MenuController, plt: Platform) {
//     super(plt);
//
//     const scale = 0.8;
//     const correction = (plt.height() - (scale * plt.height())) / 2;
//     const headerHeight = menu.getContentElement().getElementsByTagName('ion-navbar')[0].clientHeight;
//     const contentOpenedX = (plt.height() - correction - (headerHeight * scale)) + 'px';
//     const contentAni = new Animation(plt, menu.getContentElement());
//     const menuAni = new Animation(plt, menu.getMenuElement());
//
//     menuAni.fromTo('translateX', '0', '0');
//     this.ani.add(menuAni);
//
//     contentAni.fromTo('translateY', '0', contentOpenedX);
//     contentAni.fromTo('scale', '1', scale);
//     this.ani.add(contentAni);
//   }
// }
// MenuController.registerType('3d-content-down', Menu3DContentDownType);




// import { Injectable } from '@angular/core';
// import { Platform, AnimationController } from '@ionic/angular';
//
// @Injectable()
// export class ExtendMenuProvider {
//   constructor(private animationCtrl: AnimationController, private platform: Platform) {
//   }
// }
//   // Default 3D menu type
//   class Menu3DType {
//   constructor(private menu: HTMLIonMenuElement, private platform: Platform) {}
//
//   setOpenAnimation(): Animation {
//     const scale = 0.8;
//     const correction = (this.platform.width() - (scale * this.platform.width())) / 2;
//     const contentOpenedX = ((this.platform.width() - correction - 100) * (this.menu.side === 'end' ? -1 : 1)) + 'px';
//
//     const contentAni = this.animationCtrl.create()
//       .addElement(this.menu.contentEl)
//       .fromTo('translateX', '0px', contentOpenedX)
//       .fromTo('scale', '1', scale);
//
//     return this.animationCtrl.create().addAnimation([contentAni]);
//   }
// }
//
// // 3D open type
// class Menu3DOpenType {
//   constructor(private menu: HTMLIonMenuElement) {}
//
//   setOpenAnimation(): Animation {
//     const contentOpenedX = (this.menu.width() * (this.menu.side === 'end' ? -1 : 1)) + 'px';
//
//     const menuAni = this.animationCtrl.create()
//       .addElement(this.menu)
//       .fromTo('translateX', '-50%', '0')
//       .fromTo('perspective', '100em', '0')
//       .fromTo('rotateY', '90deg', '0');
//
//     const contentAni = this.animationCtrl.create()
//       .addElement(this.menu.contentEl)
//       .fromTo('translateX', '0', contentOpenedX);
//
//     return this.animationCtrl.create().addAnimation([menuAni, contentAni]);
//   }
// }
//
// // 3D skew type
// class Menu3DSkewType {
//   constructor(private menu: HTMLIonMenuElement) {}
//
//   setOpenAnimation(): Animation {
//     const contentOpenedX = (this.menu.width() * (this.menu.side === 'end' ? -1 : 1)) + 'px';
//
//     const menuAni = this.animationCtrl.create()
//       .addElement(this.menu)
//       .fromTo('translateX', '-50%', '0')
//       .fromTo('perspective', '100em', '0')
//       .fromTo('rotateY', '-90deg', '0');
//
//     const contentAni = this.animationCtrl.create()
//       .addElement(this.menu.contentEl)
//       .fromTo('translateX', '0', contentOpenedX)
//       .fromTo('rotateY', '0', '45deg');
//
//     menu.getContentElement().parentElement.style.perspective = (this.platform.width() * 2) + 'px';
//     menu.getContentElement().style.transformOrigin = '0 50%';
//
//     return this.animationCtrl.create().addAnimation([menuAni, contentAni]);
//   }
// }
//
// // 3D float up type
// class Menu3DFloatUpType {
//   constructor(private menu: HTMLIonMenuElement) {}
//
//   setOpenAnimation(): Animation {
//     const contentOpenedX = (this.menu.width() * (this.menu.side === 'end' ? -1 : 1)) + 'px';
//
//     const menuAni = this.animationCtrl.create()
//       .addElement(this.menu)
//       .fromTo('translateY', '100%', '0');
//
//     const contentAni = this.animationCtrl.create()
//       .addElement(this.menu.contentEl)
//       .fromTo('translateX', '0', contentOpenedX);
//
//     return this.animationCtrl.create().addAnimation([menuAni, contentAni]);
//   }
// }
//
// //3D scale back type
// class Menu3DScaleBackType {
//   constructor(private menu: HTMLIonMenuElement) {}
//
//   setOpenAnimation(): Animation {
//     const scale = 0.8;
//     const correction = (this.platform.width() - (scale * this.platform.width())) / 2;
//     const contentOpenedX = ((this.platform.width() - correction - 60) * (this.menu.side === 'end' ? -1 : 1)) + 'px';
//
//     const menuAni = this.animationCtrl.create()
//       .addElement(this.menu)
//       .fromTo('translateX', '-100%', '0');
//
//     const contentAni = this.animationCtrl.create()
//       .addElement(this.menu.contentEl)
//       .fromTo('translateX', '0', contentOpenedX)
//       .fromTo('scale', '1', scale)
//       .fromTo('rotateY', '0', '-45deg');
//
//     const backdropApi = this.animationCtrl.create()
//       .addElement(this.menu.backdropEl)
//       .fromTo('opacity', 0.01, 0.35);
//
//     menu.getContentElement().parentElement.style.perspective = (this.platform.width() * 3) + 'px';
//     menu.getContentElement().style.zIndex = '-2';
//
//     return this.animationCtrl.create().addAnimation([menuAni, contentAni, backdropApi]);
//   }
// }
//
// // 3D scale up type
// class Menu3DScaleUpType {
//   constructor(private menu: HTMLIonMenuElement) {}
//
//   setOpenAnimation(): Animation {
//     const contentOpenedX = (this.menu.width() * (this.menu.side === 'end' ? -1 : 1)) + 'px';
//
//     const menuAni = this.animationCtrl.create()
//       .addElement(this.menu)
//       .fromTo('translateX', '-25%', '0')
//       .fromTo('scale', '0.5', '1');
//
//     const contentAni = this.animationCtrl.create()
//       .addElement(this.menu.contentEl)
//       .fromTo('translateX', '0', contentOpenedX);
//
//     return this.animationCtrl.create().addAnimation([menuAni, contentAni]);
//   }
// }
//
// // 3D fall down type
// class Menu3DFallDownType {
//   constructor(private menu: HTMLIonMenuElement) {}
//
//   setOpenAnimation(): Animation {
//     const contentOpenedX = (this.menu.width() * (this.menu.side === 'end' ? -1 : 1)) + 'px';
//
//     const menuAni = this.animationCtrl.create()
//       .addElement(this.menu)
//       .fromTo('translateY', '-100%', '0');
//
//     const contentAni = this.animationCtrl.create()
//       .addElement(this.menu.contentEl)
//       .fromTo('translateX', '0', contentOpenedX);
//
//     return this.animationCtrl.create().addAnimation([menuAni, contentAni]);
//   }
// }
//
// // 3D rotate out type
// class Menu3DRotateOutType {
//   constructor(private menu: HTMLIonMenuElement) {}
//
//   setOpenAnimation(): Animation {
//     const contentOpenedX = (this.menu.width() * (this.menu.side === 'end' ? -1 : 1)) + 'px';
//
//     const menuAni = this.animationCtrl.create()
//       .addElement(this.menu)
//       .fromTo('translateX', '-100%', '0')
//       .fromTo('perspective', '100em', '0')
//       .fromTo('rotateY', '-90deg', '0');
//
//     const contentAni = this.animationCtrl.create()
//       .addElement(this.menu.contentEl)
//       .fromTo('translateX', '0', contentOpenedX);
//
//     return this.animationCtrl.create().addAnimation([menuAni, contentAni]);
//   }
// }
//
// // 3D reverse slide type
// class Menu3DReverseSlideType {
//   constructor(private menu: HTMLIonMenuElement) {}
//
//   setOpenAnimation(): Animation {
//     const contentOpenedX = (this.menu.width() * (this.menu.side === 'end' ? -1 : 1)) + 'px';
//
//     const menuAni = this.animationCtrl.create()
//       .addElement(this.menu)
//       .fromTo('translateX', '100%', '0');
//
//     const contentAni = this.animationCtrl.create()
//       .addElement(this.menu.contentEl)
//       .fromTo('translateX', '0', contentOpenedX);
//
//     return this.animationCtrl.create().addAnimation([menuAni, contentAni]);
//   }
// }
//
// // 3D content down type
// class Menu3DContentDownType {
//   constructor(private menu: HTMLIonMenuElement, private platform: Platform) {}
//
//   setOpenAnimation(): Animation {
//     const scale = 0.8;
//     const correction = (this.platform.height() - (scale * this.platform.height())) / 2;
//     const headerHeight = this.menu.contentEl.querySelector('ion-header').clientHeight;
//     const contentOpenedX = (this.platform.height() - correction - (headerHeight * scale)) + 'px';
//
//     const contentAni = this.animationCtrl.create()
//       .addElement(this.menu.contentEl)
//       .fromTo('translateY', '0', contentOpenedX)
//       .fromTo('scale', '1', scale);
//
//     const menuAni = this.animationCtrl.create()
//       .addElement(this.menu)
//       .fromTo('translateX', '0', '0');
//
//     return this.animationCtrl.create().addAnimation([menuAni, contentAni]);
//   }
// }


// import { Injectable } from '@angular/core';
// import { Platform, MenuController, AnimationController } from '@ionic/angular';
// import { Animation } from '@ionic/core';
//
// @Injectable()
// export class ExtendMenuProvider {
//   constructor() {}
// }
//
// const menuTypes = {
//   // Default 3D menu type
//   '3d': (menu: any, plt: Platform, animationCtrl: AnimationController) => {
//     const scale = 0.8;
//     const correction = (plt.width() - (scale * plt.width())) / 2;
//     const contentOpenedX = ((plt.width() - correction - 100) * (menu.isRightSide ? -1 : 1)) + 'px';
//
//     const contentAni = animationCtrl.create()
//       .addElement(menu.contentEl)
//       .fromTo('translateX', '0px', contentOpenedX)
//       .fromTo('scale', '1', scale);
//
//     return contentAni;
//   },
//   // ... other menu types go here
// };
//
// for (const type in menuTypes) {
//   MenuController.registerType(type, menuTypes[type]);
// }



import { Injectable } from '@angular/core';
import { Platform, MenuController, createAnimation } from '@ionic/angular';

@Injectable()
export class ExtendMenuProvider {
  constructor() {}
}

// Helper function for creating menu animations
function createMenuAnimation(menu: any, contentOpenedX: string, menuAniProps: any[], contentAniProps: any[]) {
  const menuAni = createAnimation()
    .addElement(menu.getMenuElement())
    .duration(300)
    .fill('both')
    .beforeStyles({ 'transform-origin': '0% 0%' });

  for (const prop of menuAniProps) {
    menuAni.fromTo(prop.name, prop.from, prop.to);
  }

  const contentAni = createAnimation()
    .addElement(menu.getContentElement())
    .duration(300)
    .fill('both');

  for (const prop of contentAniProps) {
    contentAni.fromTo(prop.name, prop.from, prop.to);
  }

  return createAnimation()
    .addAnimation([menuAni, contentAni]);
}

// Default 3D menu type
function create3DMenuAnimation(menu: any, plt: Platform, contentOpenedX: string) {
  return createMenuAnimation(menu, contentOpenedX, [
    { name: 'translateX', from: '-50%', to: '0' },
    { name: 'perspective', from: '100em', to: '0' },
    { name: 'rotateY', from: '90deg', to: '0' }
  ], [
    { name: 'translateX', from: '0', to: contentOpenedX }
  ]);
}

// 3D open type
function create3DOpenMenuAnimation(menu: any, plt: Platform, contentOpenedX: string) {
  return createMenuAnimation(menu, contentOpenedX, [
    { name: 'translateX', from: '-50%', to: '0' },
    { name: 'perspective', from: '100em', to: '0' },
    { name: 'rotateY', from: '90deg', to: '0' }
  ], [
    { name: 'translateX', from: '0', to: contentOpenedX }
  ]);
}

// 3D skew type
function create3DSkewMenuAnimation(menu: any, plt: Platform, contentOpenedX: string) {
  return createMenuAnimation(menu, contentOpenedX, [
    { name: 'translateX', from: '-50%', to: '0' },
    { name: 'perspective', from: '100em', to: '0' },
    { name: 'rotateY', from: '-90deg', to: '0' }
  ], [
    { name: 'translateX', from: '0', to: contentOpenedX },
    { name: 'rotateY', from: '0', to: '45deg' }
  ]);
}

// 3D fall down type
function create3DFallDownMenuAnimation(menu: any, plt: Platform, contentOpenedX: string) {
  return createMenuAnimation(menu, contentOpenedX, [
    { name: 'translateY', from: '-100%', to: '0' }
  ], [
    { name: 'translateX', from: '0', to: contentOpenedX }
  ]);
}

// 3D float up type
function create3DFloatUpMenuAnimation(menu: any, plt: Platform, contentOpenedX: string) {
  return createMenuAnimation(menu, contentOpenedX, [
    { name: 'translateY', from: '100%', to: '0' }
  ], [
    { name: 'translateX', from: '0', to: contentOpenedX }
  ]);
}

// 3D scale back type
function create3DScaleBackMenuAnimation(menu: any, plt: Platform, contentOpenedX: string) {
  return createMenuAnimation(menu, contentOpenedX, [
    { name: 'translateX', from: '-100%', to: '0' }
  ], [
    { name: 'translateX', from: '0', to: contentOpenedX },
    { name: 'scale', from: '1', to: '0.8' },
    { name: 'rotateY', from: '0', to: '-45deg' }
  ]);
}

// 3D scale up type
function create3DScaleUpMenuAnimation(menu: any, plt: Platform, contentOpenedX: string) {
  return createMenuAnimation(menu, contentOpenedX, [
    { name: 'translateX', from: '-25%', to: '0' },
    { name: 'scale', from: '0.5', to: '1' }
  ], [
    { name: 'translateX', from: '0', to: contentOpenedX }
  ]);
}

// 3D rotate out type
function create3DRotateOutMenuAnimation(menu: any, plt: Platform, contentOpenedX: string) {
  return createMenuAnimation(menu, contentOpenedX, [
    { name: 'translateX', from: '-100%', to: '0' },
    { name: 'perspective', from: '100em', to: '0' },
    { name: 'rotateY', from: '-90deg', to: '0' }
  ], [
    { name: 'translateX', from: '0', to: contentOpenedX }
  ]);
}

// 3D reverse slide type
function create3DReverseSlideMenuAnimation(menu: any, plt: Platform, contentOpenedX: string) {
  return createMenuAnimation(menu, contentOpenedX, [
    { name: 'translateX', from: '100%', to: '0' }
  ], [
    { name: 'translateX', from: '0', to: contentOpenedX }
  ]);
}

// 3D content down type
function create3DContentDownMenuAnimation(menu: any, plt: Platform, contentOpenedX: string) {
  return createMenuAnimation(menu, contentOpenedX, [
    { name: 'translateX', from: '0', to: '0' }
  ], [
    { name: 'translateY', from: '0', to: contentOpenedX },
    { name: 'scale', from: '1', to: '0.8' }
  ]);
}
